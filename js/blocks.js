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
		message0: '%1 function %2',
		args0: [
			{ type: 'field_dropdown', name: 'RETURN_TYPE', options: [ ['int', '0'], ['void', '1'], ['bool', '2'] ] },
			{ type: 'field_input', name: 'NAME', text: 'foo' },
			
		],
		inputsInLine: true,
		nextStatement: null,
		colour: EVENT_COLOUR,
		tooltip: 'Create a new function.'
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
		tooltip: 'Call a function.'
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
		tooltip: 'Returns void (ends current function).'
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
		message0: 'run motor %1 at %2 speed for %3',
		args0: [
			{ type: 'input_value', name: 'PORT', check: 'Number' },
			{ type: 'input_value', name: 'SPEED', check: 'Number' },
			{ type: 'input_value', name: 'DELTA', check: 'Number' },
		],
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: MOTOR_COLOUR,
		tooltip: 'Run motor (0 to 3) from speeds of (-1500 to 1500) at any distance.'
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
		tooltip: 'Wait for motor (0 to 3) to finish running before continuing.'
	},
	{
		type: 'kipr_motor_check',
		message0: 'check if motor %1 is done',
		args0: [
			{ type: 'input_value', name: 'PORT', check: 'Number' },
		],
		output: null,
		colour: MOTOR_COLOUR,
		tooltip: '1 if the motor is at it\'s goal, 0 otherwise.'
	},

	// SERVOS
	{
		type: 'kipr_servo_enable',
		message0: 'enable all servos',
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: SERVO_COLOUR,
		tooltip: 'Unlock servo blocks.'
	},
	{
		type: 'kipr_servo_disable',
		message0: 'disable all servos',
		inputsInline: true,
		previousStatement: null,
		nextStatement: null,
		colour: SERVO_COLOUR,
		tooltip: 'Lock servo blocks.'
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
		tooltip: 'Set servo (0 to 3) to position (0 to 2047).'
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
		tooltip: 'Position of servo (0 to 3).'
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
		tooltip: 'Create a new integer with a name and starting value.'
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
		tooltip: 'Give a variable a new value.'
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
		tooltip: 'Add a number to an integer (use a negative number to subtract).'
	},
	{
		type: 'var_ref',
		message0: '%1',
		args0: [
			{ type: 'field_input', name: 'NAME', text: 'myVar' },
		],
		output: null,
		colour: VARIABLE_COLOUR,
		tooltip: 'The value stored in a variable.'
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
		tooltip: '0 to 3'
	},
	{
		type: '.motor_speed',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: -1500, max: 1500, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: '-1500 to 1500'
	},
	{
		type: '.servo_position',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: 0, max: 2047, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: '0 to 2047'
	},
	{
		type: '.drivetrain_port',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: -3, max: 3, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: '0 to 3'
	},
	{
		type: '.time',
		message0: '%1',
		args0: [
			{ type: 'field_number', name: 'NUM', value: 0, min: 0, precision: 1 }
		],
		output: 'Number',
		colour: SHADOW_COLOUR,
		tooltip: 'Cannot be negative'
	},
]);
