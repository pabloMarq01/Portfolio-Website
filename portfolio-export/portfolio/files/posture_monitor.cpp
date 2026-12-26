#include <Wire.h>
#include <MPU6050.h>

MPU6050 mpu;

// Pins
const int ledPin = 6;
const int buzzerPin = 7;

// Raw data
int16_t ax_raw, ay_raw, az_raw;
int16_t gx_raw, gy_raw, gz_raw;

// Converted data
float ax, ay, az;
float gx, gy, gz;

// Angles
float pitch, roll;

// Calibration
float baselinePitch = 0;
float baselineRoll = 0;

// Thresholds
float angleThreshold = 10.0;   // degrees
float gyroThreshold  = 50.0;   // rotation sensitivity

void setup() {
  Serial.begin(9600);
  Wire.begin();

  pinMode(ledPin, OUTPUT);
  pinMode(buzzerPin, OUTPUT);

  mpu.initialize();

  if (!mpu.testConnection()) {
    Serial.println("MPU6050 not connected!");
    while (1);
  }

  Serial.println("Calibrating... stay still & upright");
  calibratePosture();
  Serial.println("Calibration done!");
}

void loop() {

  // -------- READ SENSOR --------
  mpu.getMotion6(&ax_raw, &ay_raw, &az_raw, &gx_raw, &gy_raw, &gz_raw);

  // Convert accelerometer → g
  ax = ax_raw / 16384.0;
  ay = ay_raw / 16384.0;
  az = az_raw / 16384.0;

  // Convert gyro → deg/sec
  gx = gx_raw / 131.0;
  gy = gy_raw / 131.0;
  gz = gz_raw / 131.0;

  // -------- CALCULATE ANGLES--------
  pitch = atan2(ax, sqrt(ay * ay + az * az)) * 180 / PI;
  roll  = atan2(ay, sqrt(ax * ax + az * az)) * 180 / PI;

  // -------- DEVIATION--------
  float pitchError = abs(pitch - baselinePitch);
  float rollError  = abs(roll - baselineRoll);

  // Detect motion (gyro)
  float gyroMotion = abs(gx) + abs(gy) + abs(gz);

  // --------Debugging--------
  Serial.print("Pitch: "); Serial.print(pitch);
  Serial.print(" Roll: "); Serial.print(roll);
  Serial.print(" | dP: "); Serial.print(pitchError);
  Serial.print(" dR: "); Serial.print(rollError);
  Serial.print(" | Gyro: "); Serial.println(gyroMotion);

  // --------POSTURE-LOGIC--------
  if (pitchError > angleThreshold ||
      rollError  > angleThreshold ||
      gyroMotion > gyroThreshold) {

    // BAD posture
    digitalWrite(ledPin, LOW);
    digitalWrite(buzzerPin, HIGH);

  }
  else {

    // GOOD posture
    digitalWrite(ledPin, HIGH);
    digitalWrite(buzzerPin, LOW);
  }

  delay(100);
}


// -------- CALIBRATION --------
void calibratePosture() {

  float sumPitch = 0;
  float sumRoll  = 0;

  //go through first 100 samples
  for (int i = 0; i < 100; i++) {

    // Blink LED during calibration
    digitalWrite(ledPin, HIGH);
    delay(50);
    digitalWrite(ledPin, LOW);
    delay(50);
    //obtain raw data again
    mpu.getAcceleration(&ax_raw, &ay_raw, &az_raw);
    //conversions
    ax = ax_raw / 16384.0;
    ay = ay_raw / 16384.0;
    az = az_raw / 16384.0;

    //calculate rotation and motion angles
    float tempPitch = atan2(ax, sqrt(ay * ay + az * az)) * 180 / PI;
    float tempRoll  = atan2(ay, sqrt(ax * ax + az * az)) * 180 / PI;
    //add to total
    sumPitch += tempPitch;
    sumRoll  += tempRoll;
  }

  //use the average from both to them set as calibrated angles.
  baselinePitch = sumPitch / 100.0;
  baselineRoll  = sumRoll / 100.0;

  digitalWrite(ledPin, LOW);
}
