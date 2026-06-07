import conf from "../conf/conf";

import { Client, Account, ID } from "appwrite";
// Create a class to handle all authentication-related operations
export class AuthService {
  // Create a new Appwrite client instance
  client = new Client();
  // Variable that will store Account service instance
  account;
  //changeable------------------------------
  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client);
  }
  // --------------------------------------

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name,
      );
      if (userAccount) {
        //call another method
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      throw error;
    }
    return null;
  }
  async logout() {
    try {
      // Delete all active sessions
      // User gets logged out from all devices
      return await this.account.deleteSessions();
      // Alternative:
      // await this.account.deleteSession("current");
      // Logs out only current device
    } catch (error) {
      console.error("Logout failed : ", error);
      throw error;
    }
  }
}
const authService = new AuthService();

export default authService;


// Think of this file as a **middleman between your React app and Appwrite**.

// Instead of calling Appwrite everywhere in your app, you put all authentication code in one place.

// ---

// ## 1. Importing things

// ```js
// import conf from "../conf/conf";
// import { Client, Account, ID } from "appwrite";
// ```

// ### What this does

// * `conf` → contains your Appwrite URL and Project ID.
// * `Client` → connects your app to Appwrite.
// * `Account` → handles login, signup, logout, user data.
// * `ID` → generates unique IDs.

// ---

// ## 2. Creating a class

// ```js
// export class AuthService {
// ```

// A class is like a **toolbox**.

// Inside this toolbox, you keep all authentication tools:

// * Signup
// * Login
// * Logout
// * Get current user

// ---

// ## 3. Creating variables

// ```js
// client = new Client();
// account;
// ```

// ### `client`

// Creates a connection object.

// ### `account`

// Will store Appwrite's Account service.

// ---

// ## 4. Constructor

// ```js
// constructor() {
//   this.client
//     .setEndpoint(conf.appwriteUrl)
//     .setProject(conf.appwriteProjectId);

//   this.account = new Account(this.client);
// }
// ```

// ### What happens here?

// When:

// ```js
// new AuthService()
// ```

// runs, the constructor runs automatically.

// ### Step 1

// ```js
// .setEndpoint(conf.appwriteUrl)
// ```

// Tells Appwrite:

// > "This is the server I want to connect to."

// ### Step 2

// ```js
// .setProject(conf.appwriteProjectId)
// ```

// Tells Appwrite:

// > "Use this project."

// ### Step 3

// ```js
// this.account = new Account(this.client);
// ```

// Creates the Account service.

// Now you can do:

// ```js
// this.account.create(...)
// this.account.get(...)
// this.account.deleteSessions(...)
// ```

// ---

// # Signup Function

// ```js
// async createAccount({ email, password, name })
// ```

// Used when user registers.

// ---

// ### Creating account

// ```js
// const userAccount = await this.account.create(
//   ID.unique(),
//   email,
//   password,
//   name
// );
// ```

// Example:

// ```js
// email = "john@gmail.com"
// password = "123456"
// name = "John"
// ```

// Appwrite creates:

// ```json
// {
//   "id": "abc123",
//   "email": "john@gmail.com",
//   "name": "John"
// }
// ```

// ---

// ### Checking success

// ```js
// if (userAccount)
// ```

// Means:

// > "Did account creation succeed?"

// ---

// ### Auto Login

// ```js
// return this.login({ email, password });
// ```

// After signup, user is logged in automatically.

// User doesn't have to login again.

// ---

// # Login Function

// ```js
// async login({ email, password })
// ```

// Used when user clicks Login.

// ---

// ### Creating session

// ```js
// await this.account.createEmailPasswordSession(
//   email,
//   password
// );
// ```

// Example:

// ```js
// email = "john@gmail.com"
// password = "123456"
// ```

// Appwrite checks credentials.

// If correct:

// ✅ User logged in

// If wrong:

// ❌ Error

// ---

// # Get Current User

// ```js
// async getCurrentUser()
// ```

// Used when app starts.

// ---

// ### Get logged-in user

// ```js
// return await this.account.get();
// ```

// Returns:

// ```json
// {
//   "$id": "123",
//   "name": "John",
//   "email": "john@gmail.com"
// }
// ```

// Useful for:

// ```js
// Navbar
// Profile Page
// Dashboard
// ```

// to know who is logged in.

// ---

// # Logout Function

// ```js
// async logout()
// ```

// Used when user clicks Logout.

// ---

// ### Delete sessions

// ```js
// return await this.account.deleteSessions();
// ```

// Means:

// > "Remove all login sessions."

// User becomes logged out.

// ---

// Example:

// Before logout:

// ```txt
// User Logged In
// ```

// After logout:

// ```txt
// User Logged Out
// ```

// ---

// # What is `async` and `await`?

// Appwrite talks to a server.

// Server takes time to respond.

// So:

// ```js
// await this.account.get();
// ```

// means:

// > "Wait until Appwrite sends the result."

// Without `await`, the code continues before the result arrives.

// ---

// # What is `try-catch`?

// ```js
// try {
//    ...
// }
// catch(error){
//    ...
// }
// ```

// Used to handle errors.

// Example:

// Wrong password:

// ```js
// await this.account.createEmailPasswordSession(...)
// ```

// fails.

// Control goes to:

// ```js
// catch(error)
// ```

// and error is stored in `error`.

// ---

// # What is `this`?

// ```js
// this.account
// ```

// means:

// > "Use the account variable inside this class."

// Example:

// ```js
// this.account.get()
// ```

// means:

// ```js
// AuthService's account object
// ```

// ---

// # Last Part

// ```js
// const authService = new AuthService();
// ```

// Creates one object from the class.

// ---

// ```js
// export default authService;
// ```

// Makes it available everywhere.

// Now in any component:

// ```js
// import authService from "../appwrite/auth";
// ```

// You can do:

// ```js
// authService.login(...)
// authService.logout(...)
// authService.getCurrentUser(...)
// ```

// ### Simple Summary

// Your file does 4 things:

// | Function           | Purpose                   |
// | ------------------ | ------------------------- |
// | `createAccount()`  | Register a new user       |
// | `login()`          | Log user in               |
// | `getCurrentUser()` | Get logged-in user's data |
// | `logout()`         | Log user out              |

// And the constructor connects your React app to Appwrite once, so the rest of the app can easily use authentication.
