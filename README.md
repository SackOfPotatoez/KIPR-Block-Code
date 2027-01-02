# KIPR Block Code
Converts blocks into C++ code for the KISS Institute for Practical Robotics Wallaby.

![](img/website.png)
## Navigation
* [Events](#events)
* [Motors](#motors)
* [Servos](#servos)
* [Drivetrain](#drivetrain)
* [Logic](#logic)
* [Variables](#variables)
* [Timing](#timing)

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

* ## run motor 0 at 0 speed for 0 ticks
![](img/motors/run-motor-0-at-0-speed-for-0-ticks.png)

* ## wait for motor 0 to finish running
![](img/motors/wait-for-motor-0-to-finish-running.png)

* ## check if motor 0 is done
![](img/motors/check-if-motor-0-is-done.png)

# Servos

# Drivetrain

# Logic

# Variables

# Timing
