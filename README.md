
## AI Development Experience – Code0

### Activity 1: Reviewing the Mongoose User Model

**Objective:**  
To review the User model and identify areas where the code could be improved before implementing the authentication functionality.

**How I Used Code0:**  
I used the Code0 VS Code extension to review my existing Mongoose User model. I asked it to check the schema validation, email uniqueness, password security, timestamps, and overall code structure.

**What Code0 Helped Me Identify:**
- Email validation was missing proper format checking.
- The unique email property needed additional duplicate-entry error handling.
- Password hashing and password comparison logic were not yet implemented.
- The existing password field was configured with `select: false` to prevent it from being returned in normal database queries.
- Automatic timestamps were already configured correctly using Mongoose.

**My Independent Verification:**  
After receiving the suggestions, I reviewed the existing User model and checked the identified issues. I understood that password hashing, duplicate-email handling, and input validation were important for building a secure authentication system.

**Outcome:**  
The review helped me understand the improvements required in my User model before developing the registration and login APIs. It also gave me a clearer idea of how to organize authentication-related functionality in the backend.

**Tools Used:** Code0, VS Code, Node.js, Express.js, MongoDB, Mongoose.
