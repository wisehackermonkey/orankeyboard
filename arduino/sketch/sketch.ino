#include <NimBLEDevice.h>
#include <TFT_eSPI.h>

TFT_eSPI tft = TFT_eSPI(320,480);
NimBLEUUID hidSvc((uint16_t)0x1812);
NimBLEUUID reportChr((uint16_t)0x2A4D);
NimBLEAdvertisedDevice* target = nullptr;
uint8_t prev[8] = {0};

char hidToAscii(uint8_t k, bool shift) {
  if (k >= 0x04 && k <= 0x1D) return (shift ? 'A' : 'a') + (k - 0x04);
  if (k >= 0x1E && k <= 0x26) return '1' + (k - 0x1E);
  if (k == 0x27) return '0';
  if (k == 0x28) return '\n';
  if (k == 0x2A) return '\b';
  if (k == 0x2C) return ' ';
  return 0;
}

void onReport(NimBLERemoteCharacteristic* c, uint8_t* d, size_t len, bool notify) {
  if (len < 8) return;
  if (len > 8) { d += len - 8; }          // some keyboards prepend a report ID
  bool shift = d[0] & 0x22;
  for (int i = 2; i < 8; i++) {
    if (!d[i]) continue;
    bool wasDown = false;
    for (int j = 2; j < 8; j++) if (prev[j] == d[i]) wasDown = true;
    if (wasDown) continue;
    char ch = hidToAscii(d[i], shift);
    if (ch == '\b') tft.print(' ');
    else if (ch) tft.print(ch);
  }
  memcpy(prev, d, 8);
}

// NimBLE-Arduino 2.x: NimBLEScanCallbacks replaces NimBLEAdvertisedDeviceCallbacks
class ScanCB : public NimBLEScanCallbacks {
  void onResult(const NimBLEAdvertisedDevice* dev) override {
    if (!target && dev->isAdvertisingService(hidSvc)) {
      target = new NimBLEAdvertisedDevice(*dev);
      NimBLEDevice::getScan()->stop();
    }
  }
};

void setup() {
  pinMode(TFT_BL, OUTPUT);
  analogWrite(TFT_BL, 100); // Lower brightness (0-255)
  Serial.begin(115200);
  tft.init(); tft.setRotation(1); tft.fillScreen(TFT_BLACK);
  tft.setTextColor(TFT_YELLOW); tft.setTextSize(2);
  pinMode(21, OUTPUT); digitalWrite(21, HIGH);   // CYD backlight

  NimBLEDevice::init("");
  NimBLEDevice::setSecurityAuth(true, true, true);

  NimBLEScan* scan = NimBLEDevice::getScan();
  scan->setScanCallbacks(new ScanCB(), false);
  scan->setActiveScan(true);
  tft.println("Put keyboard in pairing mode...");
  scan->start(30000, false);                     // 2.x: duration is in milliseconds, non-blocking
  while (!target && scan->isScanning()) delay(100);

  if (!target) { tft.println("No keyboard found"); return; }
  tft.println("Found, connecting...");

  NimBLEClient* client = NimBLEDevice::createClient();
  if (!client->connect(target)) { tft.println("Connect failed"); return; }
  client->secureConnection();

  NimBLERemoteService* svc = client->getService(hidSvc);
  if (!svc) { tft.println("No HID service"); return; }

  // 2.x: returns a const vector reference, so no dereference
  for (auto chr : svc->getCharacteristics(true)) {
    if (chr->getUUID() == reportChr && chr->canNotify())
      chr->subscribe(true, onReport);
  }
  tft.fillScreen(TFT_BLACK); tft.setCursor(0, 0);
}

void loop() { delay(100); }

