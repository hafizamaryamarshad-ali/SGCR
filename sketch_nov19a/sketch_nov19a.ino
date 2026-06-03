// Speed Control Pins
const int ENA = 3;
const int ENB = 9;

// Left Motors Direction
const int IN1 = 5;
const int IN2 = 6;

// Right Motors Direction
const int IN3 = 7;
const int IN4 = 8;

void setup() {
  // All pins as OUTPUT
  pinMode(ENA, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
}

void loop() {
  // Set full speed (255 means max speed)
  analogWrite(ENA, 255);
  analogWrite(ENB, 255);

  // 1. Move Forward
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
  delay(2000); // 2 seconds aage

  // 2. Stop
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, LOW);
  delay(2000); // 2 seconds break

  // 3. Move Backward
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, HIGH);
  delay(2000); // 2 seconds peeche
}