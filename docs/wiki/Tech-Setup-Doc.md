# Tech Setup Doc

This document provides a step-by-step guide to help you access and set up the **EkoEarn** repository for local development. It explains how to configure your development environment and run the fully functional website on your local machine. If you encounter any issues during this process, please contact the development team for assistance. Contents include:
1. [Intro to Pre-requisites](#1-intro-to-pre-requisites)
2. [Getting access to the codebase](#2getting-access-to-the-codebase)
3. [Running the website on your computer](#3-running-the-website-on-your-computer)

#  1. Intro to Pre-requisites
Before starting, ensure you have the necessary technical background and tools installed on your machine.

## 1.1 Pre-requisite Knowledge
* **Version Control (Git)**:
Understanding how to work with branches, commits, pull requests, and merge operations.

* **Command-Line Interface (CLI)**:
Basic knowledge of navigating directories and executing commands via a terminal.

* **Frontend and Backend Fundamentals**:
Familiarity with React, Node.js, TypeScript, and Vite for full-stack feature development.


## 1.2 Pre-requisite Software

Please install the following software on to your computer before starting:

* **Git**: command-line tools, so they will not come with executables to use
* **Node Version Manager (NVM)**: command-line tool for installing and managing multiple Node.js versions on your machine
* **IDE (Integrated Development Environment)**: such as VS Code— used for editing, debugging, and managing codebases


#### Ensure Git and NVM are installed
To validate a successful Git and NVM installation, open up your command line / terminal and run the following commands one by one:
```
git -v
nvm -v
```
If both commands return version numbers, the installation was successful.

#### Installing Node.JS using NVM from the terminal
Once NVM is set up, use it to install a compatible Node.js version. It is recommended to use **Node.js v20** or laterfor best compatibility with the EkoEarn project.   
Run the following commands in your terminal:
```
nvm install 20.16.11
nvm use 20.16.11
```
After switching to the installed version, verify that both Node.js and npm are available:
```
node -v
npm -v
```
A successful installation should display version numbers for both commands. If not, try restarting your terminal and re-running `nvm use 20.16.11`.

## 1.3 Optional tools/services (only needed if you test these features)
- MailHog – for local email debugging.
- Stripe test keys – required only if you want to test payment flows.
- SendGrid test keys – required only if you want to test email delivery.
- OpenAI API key – required only if you want to test AI-related features.


# 2.Getting Access to the Codebase

Before proceeding, double check that you have been granted access to the **COMP90082-2025-SEM2 / EE-Koala** repository. This section describes how to retrieve the source code and set up a local copy for development.

If you have already received the source code as a `.zip` archive, you can skip this section and move directly to [Running the Website Locally]().

## 2.1 Cloning the Repository

To create a local copy of the repository:

1. Open your terminal / command line.
2. Navigate to the directory where you want the repository to be stored (e.g., your development folder or user home directory).

Run one of the following commands depending on your workflow:

**Clone the main branch:**
```
git clone https://github.com/COMP90082-2025-sem2/EE-Koala.git
```
**Clone a specific branch:**
```
git clone -b <your-branch-name> https://github.com/COMP90082-2025-sem2/EE-Koala.git
```
Replace `<your-branch-name>` with the exact branch name (e.g., feature/frontend-ui or bugfix/session-handling).

## 2.2 Verify Successful Cloning

After cloning, navigate into the project directory:
```
cd EE-Koala
```

Run the following command to verify that the repository has been cloned successfully:
```
git status
```

If successful, you should see output similar to:
```
On branch main
nothing to commit, working tree clean
```

## 2.3 (Optional) Set Up Remote Branch Tracking

If you will frequently push changes back to GitLab, it’s a good idea to set your branch’s upstream reference:
```
git push --set-upstream origin <your-branch-name>
```

This allows you to simply run `git push` or `git pull` without specifying the remote each time. You may also use the **VS Code** interface for a more intuitive experience when managing branches and performing version control operations.



# 3. Running the Website on Your Computer  
This section explains how to run the **EkoEarn** platform locally. You will need to start the server (backend) and the client (frontend) separately in two terminal sessions.

## 3.1 Package Setup
All source code and configuration files, including the `package.json`, are located inside the src directory.  
Before running the project, install all required dependencies by executing the following commands:
```
cd src
npm install
```

## 3.2 Environment Variables (`.env`)
The .env file is already included in the repository and defines key configuration parameters such as:
* Database connection URL
* Port numbers for the client and server
* Root paths
* API keys and other environment-specific variables

For **security reasons**, the `.env` content is not displayed here as it contains login credentials to access the database. In the future, the `.env` file may be excluded from the repository to prevent exposure of sensitive information (e.g., database credentials or third-party API keys).

If you do not see a `.env` file in your local copy, please contact the development team to obtain the latest version.

## 3.3 Database Initialization
The EkoEarn platform uses a PostgreSQL database. You may use a local **PostgreSQL** instance or a cloud-hosted database such as **NeonDB** (update the `DB_URL` field in `.env`).

To synchronize your database schema with the local data model, run the following command from the /src directory:
```
npm run db:push
```
This command applies the schema defined in `shared/schema.ts` to your connected database. You can also use alternative commands if your environment provides other database migration utilities.

## 3.4 Run the Application

#### Terminal Setup
To run the application locally, you will need two terminals:
* One terminal for the backend server
* Another terminal for the frontend client
If you are using **VS Code**, you can open two terminal tabs for convenience.

#### Run the Server (Backend)
In the first terminal, navigate to the src directory and start the backend server using tsx:
```bash
cd src
npx tsx watch server/index.ts
```

If the server starts successfully, you should see the following output:
```
Initializing WebSocket server on path: /ws
serving on 127.0.0.1:5055
```

#### Run the Frontend
In the second terminal, also navigate to the src directory and start the frontend using Vite:
```
cd src
npx vite --config vite.config.ts
```
Once the build completes, open your browser and go to: `http://localhost:5173/`. You should now see the EkoEarn web application running locally.




