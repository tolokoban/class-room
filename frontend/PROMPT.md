For all routes, I need a floating button in the header at the left,
that is only visible for teachers.
This button will generate an URL that is a temporary access to the current page in "demo" mode (without the demo banner and the 3 minutes modal for copyright).

The link will look like `#/demo/[demoId]`.

When the teacher click the floating button, a modal will ask for the expiration in number of days from now, and for a password to access the current page in mode demo. We also need a short title for this access, so the teacher can remember why they created it.

This access is stored in the database with an id (`demoId`).
We use this id to create the link `#/demo/[demoId]`.

When the user reaches this URL, if it as expired, a message says so. Otherwise, we ask for the password. If the password is correct, we display the page in demo mode: everything is stored in the IndexedDB.

In the `#/` of the teacher, I also need a button "Gérer mes liens de démos". Clicking this button leads to a page where the list of the generated links with their title and expiration dates appear.
The teacher can remove a link, or extend the expiration date byb a number of days from now.

What do you think? Are there any flaw?
