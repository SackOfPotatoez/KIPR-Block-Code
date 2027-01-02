# KIPR Block Code
Converts blocks into C++ code for the KISS Institute for Practical Robotics Wallaby.

![](img/website.png)
## Navigation
**CLICK ON IT**
![](img/navigation.png)
tl;dr  ->  **CLICK ON IT**

# Events
* ## when program starts
![](img/events/when-program-starts.png)
~~~cpp
int main() {
  return 0;
}
~~~
starts the program. without it, nothing runs. whenever main() ends, your program ends.

* ## function myFunc, return integer
![](img/events/function-myFunc-return-integer.png)
~~~cpp
int myFunc() {
}
~~~
creates your own function. all functions must return something (unless you picked nothing/void).

* ## call function myFunc
![](img/events/call-function-myFunc.png)
~~~cpp
myFunc();
~~~
runs your function. whats the point of making a function if you can't use it?

* ## declare global variables
![](img/events/declare-global-variables.png)
if you use it, make sure it's the highest block. order matters. create variables here. variables created here can be used anywhere in your program.

* ## return
![](img/events/return.png)
~~~cpp
return;
~~~
returns nothing/void. also exits the function your in. unless the function's return type is nothing/void, don't use this.

* ## return 0
![](img/events/return-0.png)
~~~cpp
return 0;
~~~
returns a value. also exits the function your in. 

* ## break
![](img/events/break.png)
~~~cpp
break;
~~~
breaks out of the loop. ends it early.

* ## continue
![](img/events/continue.png)
~~~cpp
continue;
~~~
continues the loop. skip to the next step sooner.

# Motors
* ## stop all motors
![](img/motors/stop-all-motors.png)
~~~cpp
ao();
~~~
ends all motor tasks early. if your motor was running before this, too bad

* ## run motor 0 at 0 speed for 0 ticks
![](img/motors/run-motor-0-at-0-speed-for-0-ticks.png)
~~~cpp
mrp(0, 0, 0);
~~~
turns on one of the motor ports. speeds are between 0 and 1500 but are recommended to be between 0 and 1000. ticks determine how far and in what direction. make ticks negative to spin backwards.

* ## wait for motor 0 to finish running
![](img/motors/wait-for-motor-0-to-finish-running.png)
~~~cpp
bmd(0);
~~~
pauses the program until the motor stops spinning. afterwards, the program resumes.

* ## check if motor 0 is done
![](img/motors/check-if-motor-0-is-done.png)
~~~cpp
get_motor_done(0);
~~~
returns a boolean. true if the motor is free. false if the motor is doing something (motors only spin, the motor is busy spinning).

# Servos
* ## enable all servos
![](img/servos/enable-all-servos.png)
~~~cpp
enable_servos();
~~~
enables all servos. when servos are enabled, they cannot turn freely. you have to turn them using code, your hands won't turn it. applies to ALL servos.

* ## disable all servos
![](img/servos/disable-all-servos.png)
~~~cpp
disable_servos();
~~~
disables all servos. if they were enabled, this unlocks them. you can now turn them with your hands. applies to ALL servos.

* ## set servo 0 to 0
![](img/servos/set-servo-0-to-0.png)
~~~cpp
set_servo_position(0, 0);
~~~
sets this servo to this position. positions are between 0 and 2047. imagine it like a semi-circle. if 2047 isn't enough, too bad. no code can fix that for you. you have to fix it physically (unscrew the part and turn it).

* ## get position of servo 0
![](img/servos/get-position-of-servo-0.png)
~~~cpp
get_servo_position(0);
~~~
returns an integer. gives you a number between 0 and 2047, the current position it is in.

# Drivetrain
* ## 2-wheel drivetrain
![](img/drivetrain/2-wheel-drivetrain.png)
~~~cpp
const int DRIVE_PORTS[2] = {0, 0};
const int DRIVE_DIRS[2] = {1, 1};
void DRIVE(int DIR, int SPD, int DLT) {
    mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * DIR);
    mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * DIR);
    bmd(DRIVE_PORTS[0]);
    bmd(DRIVE_PORTS[1]);
}
void TURN(int DIR, int SPD, int DLT) {
    if (DIR == -1) {
        mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * -1);
        mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1]);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
    } else {
        mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0]);
        mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * -1);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
    }
}
~~~
creates a drivetrain for you that moves your robot. put this at the top of your code. **YOU CAN ONLY HAVE ONE DRIVETRAIN. ONLY WORKS FOR MOTORS.** saves you the work of making your own driving and turning functions. put in the ports and whether or not that motor is reversed or not.

* ## 4-wheel drivetrain
![](img/drivetrain/4-wheel-drivetrain.png)
~~~cpp
const int DRIVE_PORTS[4] = {0, 0, 0, 0};
const int DRIVE_DIRS[4] = {1, 1, 1, 1};
void DRIVE(int DIR, int SPD, int DLT) {
    mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * DIR);
    mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * DIR);
    mrp(DRIVE_PORTS[2], SPD, DLT * DRIVE_DIRS[2] * DIR);
    mrp(DRIVE_PORTS[3], SPD, DLT * DRIVE_DIRS[3] * DIR);
    bmd(DRIVE_PORTS[0]);
    bmd(DRIVE_PORTS[1]);
    bmd(DRIVE_PORTS[2]);
    bmd(DRIVE_PORTS[3]);
}
void TURN(int DIR, int SPD, int DLT) {
    if (DIR == -1) {
        mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * -1);
        mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1]);
        mrp(DRIVE_PORTS[2], SPD, DLT * DRIVE_DIRS[2] * -1);
        mrp(DRIVE_PORTS[3], SPD, DLT * DRIVE_DIRS[3]);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
        bmd(DRIVE_PORTS[2]);
        bmd(DRIVE_PORTS[3]);
    } else {
        mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0]);
        mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * -1);
        mrp(DRIVE_PORTS[2], SPD, DLT * DRIVE_DIRS[2]);
        mrp(DRIVE_PORTS[3], SPD, DLT * DRIVE_DIRS[3] * -1);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
        bmd(DRIVE_PORTS[2]);
        bmd(DRIVE_PORTS[3]);
    }
}
~~~
creates a drivetrain for you that moves your robot. put this at the top of your code. **YOU CAN ONLY HAVE ONE DRIVETRAIN. ONLY WORKS FOR MOTORS.** saves you the work of making your own driving and turning functions. put in the ports and whether or not that motor is reversed or not.

* ## drive robot
![](img/drivetrain/drive-robot.png)
~~~cpp
DRIVE(1, 0, 0);
~~~
after you've created your drivetrain, use this to move forwards or backwards at a speed from 0 to 1500. stay in 0 and 1000 for the highest precision. ticks determine how far you want to move.

* ## turn robot
![](img/drivetrain/turn-robot.png)
~~~cpp
TURN(-1, 0, 0);
~~~
after you've created your drivetrain, use this to turn left or right at a speed from 0 to 1500. stay in 0 and 1000 for the highest precision. ticks determine how far you want to turn.

# Logic
* ## if
![](img/logic/if.png)
~~~cpp
if () {
}
~~~

* ## if else
![](img/logic/if-else.png)
~~~cpp
if () {
{ else {
}
~~~

* ## while
![](img/logic/while.png)
~~~cpp
while () {
}
~~~

* ## for
![](img/logic/for.png)
~~~cpp
for () {
}
~~~

* ## compare
![](img/logic/compare.png)
~~~cpp
x == y;
x !- y;
x < y;
x <= y;
x > y;
x >= y;
~~~

* ## and or
![](img/logic/and-or.png)
~~~cpp
&&
||
~~~

* ## not
![](img/logic/not.png)
~~~cpp
!
~~~

* ## true false
![](img/logic/boolean.png)
~~~cpp
true;
false;
~~~

# Variables
* ## new integer myVar = 0
![](img/variables/var-new.png)
~~~cpp
int myVar = 0;
~~~

* ## set integer myVar to 0
![](img/variables/var-set.png)
~~~cpp
myVar = 0
~~~

* ## change integer myVar by 1
![](img/variables/var-change.png)
~~~cpp
myVar += 1
~~~

* ## myVar
![](img/variables/var.png)
~~~cpp
myVar
~~~

# Timing
* ## myVar
![](img/variables/var-new.png)
