# The threats of Nailbox

What do we build? A shop with a search, and a database behind it.

| Door | Who is outside? | What can he send? | What can he get? |
|---|---|---|---|
| search | each stranger | each text | the full database |
| office page | who knows the address | nothing | all orders |
| sign-in | each stranger | many passwords | one account |
| picture upload | the team | a file that is no picture | a wrong file in the shop |

What do we do about it?

- search: the word goes to the database as a parameter
- office page: it asks for a token
- sign-in: open, a limit for wrong passwords
- picture upload: open, a check of the file

Was it enough?

- search: the test with the strange word is green
- office page: a request with no token gets 401
