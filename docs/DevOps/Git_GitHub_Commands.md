Git & GitHub Commands Reference

Project: ToolShop-Enterprise-Automation
Document Type: Git and GitHub Command Reference
Version: 1.0
Platform: macOS / VS Code / GitHub

⸻

1. Git and GitHub Fundamentals

Git and GitHub are different technologies.

Technology	        Purpose
Git	            Distributed version control system
GitHub	        Cloud platform for hosting Git repositories
GitHub CLI	    Command-line tool for interacting with GitHub
Git Bash	    Terminal environment commonly used on Windows
VS Code	        IDE with integrated Git support

Our project uses Git locally and GitHub for remote repository management.

2. Initial Git Configuration

Configure your Git identity.

Set username

git config --global user.name "Your Name"

Set email

git config --global user.email "your-email@example.com"

Verify configuration

git config --global --list

Check Git version

git --version

Set default branch name

git config --global init.defaultBranch main

3. Repository Initialization

Initialize a Git repository

git init

Check repository status

git status

View current branch

git branch

Create a new branch

git branch branch-name

Initialize and switch to a new branch

git switch -c feature-name

4. Connecting Local Repository to GitHub

Add remote repository

git remote add origin https://github.com/USERNAME/REPOSITORY.git

Verify remote repository

git remote -v

Change remote URL

git remote set-url origin https://github.com/USERNAME/REPOSITORY.git

Remove remote repository

git remote remove origin

Push initial code to GitHub

git push -u origin main

The -u option establishes upstream tracking for the branch.

After the initial push, you can generally use:

git push

5. Daily Git Commands

These are the commands you will use most frequently.

Step 1: Check modified files

git status

Step 2: Add all changes

git add .

Step 3: Add a specific file

git add filename

Example:

git add test-data/users.json

Step 4: Commit changes

git commit -m "Add test data management utilities"

Step 5: Push changes to GitHub

git push

Complete daily workflow

git status
git add .
git commit -m "Your commit message"
git push

6. Git Pull and Fetch Commands

Download remote changes and integrate them

git pull

Download remote changes without integrating

git fetch

Fetch a specific branch

git fetch origin main

Pull a specific branch

git pull origin main

Compare local and remote changes

git diff

7. Branch Management

Branches allow us to work on different features independently.

List all local branches

git branch

List local and remote branches

git branch -a

Create a branch

git branch feature/api-automation

Switch branches

git switch feature/api-automation

Create and switch to a branch

git switch -c feature/api-automation

Rename current branch

git branch -m new-branch-name

Delete a local branch

git branch -d branch-name

Delete a remote branch

git push origin --delete branch-name

8. Merging Branches

Merge changes from one branch into another.

Example: Merge a feature branch into main.

Step 1: Switch to main

git switch main

Step 2: Update main

git pull origin main

Step 3: Merge feature branch

git merge feature/api-automation

Step 4: Push merged changes

git push origin main

For team projects, GitHub Pull Requests are generally preferred because they support code review and approval before merging.

9. Git Stash Commands

Stash temporarily saves uncommitted changes.

Save current changes

git stash

Save with a description

git stash push -m "Work in progress on API tests"

View saved stashes

git stash list

Apply latest stash

git stash apply

Apply and remove latest stash

git stash pop

Delete a specific stash

git stash drop stash@{0}

Delete all stashes

git stash clear

10. Git Log and History Commands

View commit history

git log

View compact commit history

git log --oneline

View commit history with branches

git log --oneline --graph --all

View details of the latest commit

git show

View changes in the latest commit

git show --stat

View file-specific history

git log -- filename

11. Undo and Restore Commands

Use these commands carefully because some operations can discard work.

Unstage a file

git restore --staged filename

Unstage all files

git restore --staged .

Discard changes in a tracked file

git restore filename

Warning: This discards uncommitted changes in that file.

Undo the latest commit but retain changes staged

git reset --soft HEAD~1

Undo the latest commit and retain changes unstaged

git reset HEAD~1

Create a new commit that reverses an earlier commit

git revert COMMIT_ID

Prefer git revert when reversing commits already pushed to a shared branch.

Avoid using git reset --hard unless you fully understand its impact. It can permanently discard uncommitted work.

12. Git Diff Commands

View unstaged changes

git diff

View staged changes

git diff --staged

Compare two branches

git diff main feature/api-automation

Compare a specific file

git diff filename

13. Git Tag Commands

Tags are useful for marking project versions and releases.

Create a tag

git tag v1.0.0

Create an annotated tag

git tag -a v1.0.0 -m "Initial framework release"

View tags

git tag

Push a specific tag

git push origin v1.0.0

Push all tags

git push origin --tags

Delete a local tag

git tag -d v1.0.0

Delete a remote tag

git push origin --delete v1.0.0

14. Git Ignore Configuration

The .gitignore file prevents unwanted files from being committed.

Example:

node_modules/
.env
.env.*
!.env.example
playwright-report/
test-results/
.DS_Store

Check ignored files

git status --ignored

Check why a file is ignored

git check-ignore -v filename

Important: If a file was already tracked, adding it to .gitignore will not automatically remove it from Git tracking.

15. GitHub Authentication

GitHub supports HTTPS and SSH authentication.

HTTPS

GitHub no longer supports account-password authentication for Git operations over HTTPS.

Use GitHub CLI or a Personal Access Token when prompted by an approved authentication flow.

GitHub CLI

Check whether GitHub CLI is installed:

gh --version

Authenticate:

gh auth login

Check authentication:

gh auth status

Clone a repository:

gh repo clone USERNAME/REPOSITORY

View repository information:

gh repo view

16. GitHub Pull Request Commands

Using GitHub CLI:

Create a Pull Request

gh pr create

List Pull Requests

gh pr list

View a Pull Request

gh pr view

Check Pull Request status

gh pr status

Checkout a Pull Request locally

gh pr checkout PR_NUMBER

Merge a Pull Request

gh pr merge PR_NUMBER

17. Git Conflict Resolution

Merge conflicts can occur when multiple branches modify the same content.

Check conflict status

git status

After manually resolving conflicts

git add .

Complete the merge

git commit

Abort an unfinished merge

git merge --abort

Always inspect the final file contents before committing conflict resolutions.

18. Useful Repository Inspection Commands

Show repository root

git rev-parse --show-toplevel

Show current branch

git branch --show-current

Show remote information

git remote -v

Show tracked files

git ls-files

Show repository configuration

git config --list

Show file changes

git status --short

19. Recommended Daily Workflow for ToolShop Automation

For our project, follow this workflow whenever a new feature or documentation task is completed.

Before starting work

git status
git pull

After completing work

git status
git add .
git commit -m "Describe the completed work"
git push

Example commit messages

git commit -m "Add functional test scenarios"
git commit -m "Add test data strategy documentation"
git commit -m "Implement dynamic test data generator"
git commit -m "Add reusable Playwright fixtures"
git commit -m "Add API automation framework"

20. Recommended Branching Strategy

As the project grows, we will use feature-based branches.

Branch	Purpose
main	Stable project code
develop	Integration of completed features
feature/ui-automation	UI automation development
feature/api-automation	API automation development
feature/test-data	Test data management
feature/agentic-ai	Agentic AI implementation
bugfix/locator-issues	Bug fixes

Feature branches should be merged through reviewed Pull Requests.

⸻

21. Quick Reference – Most Frequently Used Commands

Command	Purpose
git status	Check repository status
git add .	Stage all changes
git add filename	Stage a specific file
git commit -m "message"	Commit changes
git push	Push changes to GitHub
git pull	Pull remote changes
git fetch	Fetch remote changes
git log --oneline	View commit history
git branch	List branches
git switch main	Switch to main
git switch -c branch-name	Create and switch branch
git merge branch-name	Merge a branch
git stash	Temporarily save changes
git diff	View changes
git restore filename	Discard unstaged changes
git remote -v	View remote repository
git clone URL	Clone repository

⸻

22. Official Documentation

* Git Documentation: https://git-scm.com/doc
* GitHub Documentation: https://docs.github.com/
* GitHub CLI Documentation: https://cli.github.com/manual/
* GitHub Skills: https://skills.github.com/

⸻

Document Status: Version 1.0
Project: ToolShop-Enterprise-Automation
Purpose: Daily Git and GitHub reference for automation framework development.