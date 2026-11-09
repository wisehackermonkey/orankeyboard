/*
 * This Arduino UNO R4 code was developed by newbiely.com
 *
 * This Arduino UNO R4 code is made available for public use without any restriction
 *
 * For comprehensive instructions and wiring diagrams, please visit:
 * https://newbiely.com/tutorials/arduino-uno-r4/arduino-uno-r4-servo-motor
 */

#include <Servo.h>

Servo servo;  // Initialize a Servo object to manage a servo

void setup() {
  servo.attach(9);  // Connects the servo on pin 9 to the servo object
  servo.write(0);   // Moves the servo to 0 degrees immediately upon startup
}

void loop() {
  for (int pos = 0; pos <= 180; pos += 1) {  // Gradually move the servo from 0 to 180 degrees
    servo.write(pos);  // Set servo position to 'pos' degrees
    delay(10);         // Delay 10ms to allow the servo to reach the new position
  }

  for (int pos = 180; pos >= 0; pos -= 1) {  // Gradually move the servo from 180 back to 0 degrees
    servo.write(pos);                        // Set servo position to 'pos' degrees
    delay(10);                               // Delay 10ms to allow the servo to reach the new position
  }
}
