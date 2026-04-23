1\. 📌 Project Overview
-----------------------

**What is the app?** A community-driven web platform designed to bridge the gap for international students before they relocate.

**Who is it for?** Primarily students from Nepal (starting niche) moving to countries like Australia for higher education, as well as seniors already living there.

**What problem does it solve?** It eliminates the "going alone" anxiety and the reliance on consultancy marketing by providing direct connections to real peers and trustworthy guidance from seniors.

2\. 🎯 Core Features
--------------------

*   **User Profiles:** Specialized profiles showing country, university, course, and intake.
    
*   **Smart Matching:** Automatic discovery of students with identical destination details.
    
*   **Chat System:** 1:1 and group messaging to build friendships early.
    
*   **Community Posts:** A feed for sharing visa experiences, asking questions, and tips.
    
*   **Marketplace:** A hub to find roommates, part-time job leads, and used essentials.
    

3\. 🏗️ High-Level Architecture
-------------------------------

The app follows a **Client-Server** model:

*   **Frontend:** React (for a dynamic, fast UI).
    
*   **Backend:** Node.js + Express.js (to handle logic and API requests).
    
*   **Database:** PostgreSQL (to store structured user and marketplace data).
    

**The Flow:**Client sends request → Backend processes via API → Database stores/fetches data → Response returned to Client.

4\. 🗄️ Database Design (Conceptual)
------------------------------------

Here is how the data will be organized:

*   **Users:** id, name, email, university, course, intake\_date, status.
    
*   **Connections:** id, sender\_id, receiver\_id, status (pending/accepted).
    
*   **Messages:** id, chat\_id, sender\_id, text, timestamp.
    
*   **Posts:** id, user\_id, title, content, category.
    
*   **Marketplace:** id, user\_id, item\_name, price, description, type (job/housing/item).
    

5\. 🔄 Key Workflows
--------------------

**Example: User Matching Flow**

1.  User logs in to their dashboard.
    
2.  The system queries the database for other users where university AND intake match the current user.
    
3.  The UI displays a "People you might know" list based on those results.
    

**Example: Connection Flow**

1.  User sends a "Connect" request.
    
2.  Backend creates a record in the connections table.
    
3.  Once accepted, the messaging feature is unlocked for those two users.
    

6\. 📈 Future Improvements
--------------------------

*   **Real-time Scaling:** Implementing advanced socket management for thousands of active chats.
    
*   **Verification System:** Adding a "Verified Student" badge via university email or document upload.
    
*   **Notifications:** Real-time browser and mobile alerts for messages or post replies.
    
*   **Mobile App:** Developing a cross-platform mobile version using React Native.