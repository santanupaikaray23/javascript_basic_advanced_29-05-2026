Array is the collection of similar/homogenious/hetrigenious data types.
var a = [1, 2, 3, 4, 5];(Array of number)
var b = ['dgds', 'sdfsd', 'sdfsdf'];(Array of string)
var c = [true, false, true, false];(Array of boolean)
var d = [1, 'sdfsd', true, null, undefined];(Array of mixed data types)

var city = ["London","Delhi","Kolkata","Odisha"]

> var city = ["London","Delhi","Kolkata","Odisha"]
undefined
> city.slice(1)
[ 'Delhi', 'Kolkata', 'Odisha' ]
> city.slice(2)
[ 'Kolkata', 'Odisha' ]
> var city = ["London","Delhi","Kolkata","Odisha"]
undefined
> city.slice(2,3)
[ 'Kolkata' ]

splice(startIndex, deleteCount, values)