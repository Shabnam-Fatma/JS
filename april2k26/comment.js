// IMPLICIT RETURNS V/S EXPLICIT RETURN
// Implicit — no curly braces, returns automatically
// .then((num) => num * 2)

// Explicit — curly braces, must write return yourself
// .then((num) => {
//     return num * 2;
// })

// Why variables disappear after a function runs
// This is called memory management.
// JavaScript automatically cleans up after functions finish.

// Every time a function is called — JavaScript creates a private workspace for it.
//  When the function returns — that workspace is destroyed.
// That workspace is called an Execution Context. ******

function greet() {
  let name = "Siddiquah";
  console.log(name);
}

greet();

// greet() is called.
// javascript creates a workspace for greet (that workspace is called Execution Context)
//    ┌─────────────────────┐
//    │  greet's workspace  │
//    │  name = "Siddiquah" │
//    └─────────────────────┘
// console.log(name) runs → logs "Siddiquah"
// greet() finishes and returns
// JavaScript destroys the workspace:
//    ┌─────────────────────┐
//    │  greet's workspace  │  ← GONE. Deleted. Cleaned up.
//    │  name = "Siddiquah" │  ← name is gone with it
//    └─────────────────────┘
// name no longer exists anywhere

// Why does JavaScript do this?
// Memory. If every variable from every function call stayed in memory forever —
// your computer would run out of RAM very quickly.
// Imagine calling a function 10,000 times. If every variable from every call stayed alive —
// that is 10,000 copies of every variable sitting in memory doing nothing. 
// JavaScript cleans them up the moment they are no longer needed.


// The technical name
// This cleanup process is called Garbage Collection.
// JavaScript has an automatic garbage collector running in the background. Its one job is:
// Find variables that nothing is using anymore. Delete them. Free the memory.
// When a function returns and nothing holds a reference to its variables — 
// the garbage collector sees them and deletes them.