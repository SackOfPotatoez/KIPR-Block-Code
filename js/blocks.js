// Block definitions. Each block needs a unique "type".

const EVENT_COLOUR = '#f5cd1d';
const MOTOR_COLOUR = '#59a9d4';
const SERVO_COLOUR = '#186ded';
const DRIVETRAIN_COLOUR = '#5c13a1';
const TIME_COLOUR = '#4eb53c';
const LOGIC_COLOUR = '#eda51f';
const VARIABLE_COLOUR = '#e67e22';
const THREADS_COLOUR = '#e62222';
const SHADOW_COLOUR = '#5b68a6';

Blockly.common.defineBlocksWithJsonArray([
	// EVENTS
	{
		type: 'func_main',
		message0: 'when program starts',
		nextStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Creates main function.'
	},
	{
		type: 'func_new',
		message0: 'function %1, return %2',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'foo' },
			{ type: 'field_dropdown', name: 'RETURN_TYPE', options: [ ['integer', 'int'], ['nothing', 'void'], ['boolean', 'bool'] ] },
		],
		inputsInLine: true,
		nextStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Creates a new function.'
	},
	{
		type: 'func_ref',
		message0: 'call function %1',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'foo' }
		],
		inputsInLine: true,
		previousStatement: null,
		nextStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Calls a function.'
	},
	{
		type: 'global',
		message0: 'declare global variables',
		nextStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Declare global variables here. All functions can access these variables'
	},
	{
		type: 'return_empty',
		message0: 'return',
		previousStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Returns nothing (ends current function).'
	},
	{
		type: 'return_value',
		message0: 'return %1',
		args0: [
			{ type: 'input_value', name: 'VALUE' }
		],
		previousStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Returns a value (ends current function).'
	},
	{
		type: 'break',
		message0: 'break',
		previousStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Exits/breaks out of the scope.'
	},
	{
		type: 'continue',
		message0: 'continue',
		previousStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Continues the current scope.'
	},

	// MOTORS
	{
		type: 'kipr_motor_disable',
		message0: 'stop all motors',
		previousStatement: null,
		nextStatement: null,
		colour: MOTOR_COLOUR,
		tooltip: 'Ends all tasks assigned to all motors.'
	},
	{
		type: 'kipr_motor_drive',
		message0: 'run motor %1 at %2 speed for %3 ticks',
		args0: [
			{ type: 'input_value', name: 'PORT', check: 'Number' },
			{ type: 'input_value', name: 'SPEED', check: 'Number' },
			{ type: 'input_value', name: 'DELTA', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: MOTOR_COLOUR,
		tooltip: 'Run this motor from speeds of 0 to 1500 at any distance.'
	},
	{
		type: 'kipr_motor_wait',
		message0: 'wait for motor %1 to finish running',
		args0: [
			{ type: 'input_value', name: 'PORT', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: MOTOR_COLOUR,
		tooltip: 'Wait for this motor to finish running before continuing.'
	},
	{
		type: 'kipr_motor_check',
		message0: 'check if motor %1 is done',
		args0: [
			{ type: 'input_value', name: 'PORT', check: 'Number' },
		],
		output: null,
		colour: MOTOR_COLOUR,
		tooltip: 'Returns a 1 if the motor is at it\'s goal, 0 otherwise.'
	},

	// SERVOS
	{
		type: 'kipr_servo_enable',
		message0: 'enable all servos',
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: SERVO_COLOUR,
		tooltip: 'Unlocks all servo blocks.'
	},
	{
		type: 'kipr_servo_disable',
		message0: 'disable all servos',
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: SERVO_COLOUR,
		tooltip: 'Locks all servo blocks.'
	},
	{
		type: 'kipr_servo_set',
		message0: 'set servo %1 to %2',
		args0: [
			{ type: 'input_value', name: 'PORT', check: 'Number' },
			{ type: 'input_value', name: 'POSITION', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: SERVO_COLOUR,
		tooltip: 'Set this servo to a position from 0 to 2047).'
	},
	{
		type: 'kipr_servo_get',
		message0: 'get position of servo %1',
		args0: [
			{ type: 'input_value', name: 'PORT', check: 'Number' },
		],
		inputsInline: true,
		output: null,
		colour: SERVO_COLOUR,
		tooltip: 'Returns the position of this servo.'
	},

	// DRIVETRAIN
	{
		type: 'drivetrain_create_2',
		message0: '2-wheel drivetrain',
		message1: 'left motor port %1, reversed %2',
		args1: [
			{ type: 'field_dropdown', name: 'L_PORT', options: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']] },
			{ type: 'field_checkbox', name: 'L_REVERSED', checked: false }
		],
		message2: 'right motor port %1, reversed %2',
		args2: [
			{ type: 'field_dropdown', name: 'R_PORT', options: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']] },
			{ type: 'field_checkbox', name: 'R_REVERSED', checked: false }
		],
		colour: DRIVETRAIN_COLOUR,
		tooltip: 'Creates some premade functions that help move your robot. You can only use the 2 wheel or the 4 wheel version, not both.'
	},
	{
		type: 'drivetrain_create_4',
		message0: '4-wheel drivetrain',
		message1: 'front left motor port %1, reversed %2',
		args1: [
			{ type: 'field_dropdown', name: 'FL_PORT', options: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']] },
			{ type: 'field_checkbox', name: 'FL_REVERSED', checked: false }
		],
		message2: 'front right motor port %1, reversed %2',
		args2: [
			{ type: 'field_dropdown', name: 'FR_PORT', options: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']] },
			{ type: 'field_checkbox', name: 'FR_REVERSED', checked: false }
		],
		message3: 'back left motor port %1, reversed %2',
		args3: [
			{ type: 'field_dropdown', name: 'BL_PORT', options: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']] },
			{ type: 'field_checkbox', name: 'BL_REVERSED', checked: false }
		],
		message4: 'back right motor port %1, reversed %2',
		args4: [
			{ type: 'field_dropdown', name: 'BR_PORT', options: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']] },
			{ type: 'field_checkbox', name: 'BR_REVERSED', checked: false }
		],
		colour: DRIVETRAIN_COLOUR,
		tooltip: 'Creates some premade functions that help move your robot. You can only use the 2 wheel or the 4 wheel version, not both.'
	},
	{
		type: 'drivetrain_drive',
		message0: 'drive robot %1 at %2 speed for %3 ticks',
		args0: [
			{ type: 'field_dropdown', name: 'DIR', options: [['straight', '1'], ['backwards', '-1']] },
			{ type: 'input_value', name: 'SPEED', check: 'Number' },
			{ type: 'input_value', name: 'DELTA', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: DRIVETRAIN_COLOUR,
		tooltip: 'Move the robot forwards or backwards at a speed from 0 to 1500 and at any distance.'
	},
	{
		type: 'drivetrain_turn',
		message0: 'drive robot %1 at %2 speed for %3 ticks',
		args0: [
			{ type: 'field_dropdown', name: 'DIR', options: [['left', '-1'], ['right', '1']] },
			{ type: 'input_value', name: 'SPEED', check: 'Number' },
			{ type: 'input_value', name: 'DELTA', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: DRIVETRAIN_COLOUR,
		tooltip: 'Turn the robot left or right at a speed from 0 to 1500 and at any distance.'
	},

	// LOGIC
	{
		type: 'if',
		message0: 'if %1',
		args0: [
			{ type: 'input_value', name: 'CONDITION', check: 'Boolean' },
		],
		message1: 'then %1',
		args1: [
			{ type: 'input_statement', name: 'THEN' },
		],
		previousStatement: null,
		nextStatement: null,
		colour: LOGIC_COLOUR,
		tooltip: 'Run "then" if the condition is true.'
	},
	{
		type: 'if_else',
		message0: 'if %1',
		args0: [
			{ type: 'input_value', name: 'CONDITION', check: 'Boolean' },
		],
		message1: 'then %1',
		args1: [
			{ type: 'input_statement', name: 'THEN' },
		],
		message2: 'else %1',
		args2: [
			{ type: 'input_statement', name: 'ELSE' },
		],
		previousStatement: null,
		nextStatement: null,
		colour: LOGIC_COLOUR,
		tooltip: 'Run "then" if the condition is true, otherwise run "else".'
	},
	{
		type: 'while',
		message0: 'while %1',
		args0: [
			{ type: 'input_value', name: 'CONDITION', check: 'Boolean' },
		],
		message1: 'do %1',
		args1: [
			{ type: 'input_statement', name: 'DO' },
		],
		previousStatement: null,
		nextStatement: null,
		colour: LOGIC_COLOUR,
		tooltip: 'Keep repeating "do" until the condition is false.'
	},
	{
		type: 'for',
		message0: 'for %1 starting at %2 until %3 incrementing by %4',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'i' },
			{ type: 'input_value', name: 'FROM', check: 'Number' },
			{ type: 'input_value', name: 'TO', check: 'Number' },
			{ type: 'input_value', name: 'BY', check: 'Number' },
		],
		message1: 'do %1',
		args1: [
			{ type: 'input_statement', name: 'DO' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: LOGIC_COLOUR,
		tooltip: 'Repeat "do" while counting up from one number to another.'
	},
	{
		type: 'compare',
		message0: '%1 %2 %3',
		args0: [
			{ type: 'input_value', name: 'A' },
			{ type: 'field_dropdown', name: 'OP', options: [['=', '=='], ['\u2260', '!='], ['<', '<'], ['\u2264', '<='], ['>', '>'], ['\u2265', '>=']] },
			{ type: 'input_value', name: 'B' },
		],
		inputsInline: true,
		output: 'Boolean',
		colour: LOGIC_COLOUR,
		tooltip: 'Compare two values.'
	},
	{
		type: 'and_or',
		message0: '%1 %2 %3',
		args0: [
			{ type: 'input_value', name: 'A', check: 'Boolean' },
			{ type: 'field_dropdown', name: 'OP', options: [['and', '&&'], ['or', '||']] },
			{ type: 'input_value', name: 'B', check: 'Boolean' },
		],
		inputsInline: true,
		output: 'Boolean',
		colour: LOGIC_COLOUR,
		tooltip: '"and" needs both to be true. "or" needs at least one to be true.'
	},
	{
		type: 'not',
		message0: 'not %1',
		args0: [
			{ type: 'input_value', name: 'VALUE', check: 'Boolean' },
		],
		output: 'Boolean',
		colour: LOGIC_COLOUR,
		tooltip: 'Flips true to false and false to true.'
	},
	{
		type: 'boolean',
		message0: '%1',
		args0: [
			{ type: 'field_dropdown', name: 'BOOL', options: [['true', 'true'], ['false', 'false']] },
		],
		output: 'Boolean',
		colour: LOGIC_COLOUR,
		tooltip: 'True or false.'
	},

	// VARIABLES
	{
		type: 'integer_declare',
		message0: 'new integer %1 = %2',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'myVar' },
			{ type: 'input_value', name: 'VALUE', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: VARIABLE_COLOUR,
		tooltip: 'Create a new integer variable with a name and starting value.'
	},
	{
		type: 'integer_set',
		message0: 'set integer %1 to %2',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'myVar' },
			{ type: 'input_value', name: 'VALUE', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: VARIABLE_COLOUR,
		tooltip: 'Give an integer variable a new value.'
	},
	{
		type: 'integer_increment',
		message0: 'change integer %1 by %2',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'myVar' },
			{ type: 'input_value', name: 'CHANGE', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: VARIABLE_COLOUR,
		tooltip: 'Add a number to an integer variable (use a negative number to subtract).'
	},
	{
		type: 'var_ref',
		message0: '%1',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'myVar' },
		],
		output: null,
		colour: VARIABLE_COLOUR,
		tooltip: 'Checks the value stored in a variable.'
	},

	// TIMING
	{
		type: 'kipr_wait',
		message0: 'wait %1 milliseconds',
		args0: [
			{ type: 'input_value', name: 'TIME', check: 'Number' },
		],
		previousStatement: null,
		nextStatement: null,
		colour: TIME_COLOUR,
		tooltip: 'Temporarily pause the program.'
	},
	{
		type: 'kipr_timed_stop',
		message0: 'end program in %1 seconds',
		args0: [
			{ type: 'input_value', name: 'TIME', check: 'Number' },
		],
		previousStatement: null,
		nextStatement: null,
		colour: TIME_COLOUR,
		tooltip: 'Ends the program after this amount of time.'
	},

	// SHADOWS
	{
		type: '.port',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: 0, max: 3, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: 'Between ports 0 to 3.'
	},
	{
		type: '.motor_speed',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: 0, max: 1500, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: 'Speeds from 0 to 1500. It is recommended to stay below 1000.'
	},
	{
		type: '.servo_position',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: 0, max: 2047, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: 'A servo position from 0 to 2047.'
	},
	{
		type: '.time',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: 0, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: 'Cannot be negative. Represents a unit of time.'
	},
]);
