# 🚀 Project Documentation: Student Bridge Platform

## 1. 📌 Project Overview
A community-driven web platform designed to bridge the gap for international students before they relocate. Unlike anonymous forums, this platform focuses on **trust-based, real-user connections.**

* **Target Audience:** Primarily students from Nepal (initial niche) moving to countries like Australia, and seniors already established there.
* **The Problem:** High "going alone" anxiety and over-reliance on biased consultancy marketing.
* **The Solution:** Direct peer-to-peer connections and trustworthy guidance from experienced seniors.

---

## 2. 🎯 Core Features
* **User Profiles:** Specialized data points including country, university, course, and intake year.
* **Smart Matching:** Automatic discovery of students with identical destination details.
* **Chat System:** 1:1 and group messaging to build friendships pre-departure.
* **Community Posts:** A focused feed for sharing visa experiences, Q&As, and tips.
* **Marketplace:** A hub for finding roommates, part-time job leads, and second-hand essentials.

---

## 3. 🏗️ High-Level Architecture
The application utilizes a standard **Client-Server** model for reliability and speed:

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React | Dynamic, fast, and responsive User Interface. |
| **Backend** | Node.js + Express.js | Handles business logic, API routing, and request processing. |
| **Database** | PostgreSQL | Structured storage for users, posts, and marketplace data. |

**The Request Flow:** 
`Client (Request)` → `Backend API (Logic)` → `Database (Persistence)` → `Response (JSON)`

---

## 4. 🗄️ Database Design (Conceptual)
The schema is designed to handle relational data efficiently:

### User & Social Tables
* **Users:** `id`, `name`, `email`, `password`, `country_origin`, `target_country`, `university`, `course`, `intake_date`, `status` (planning | accepted | arrived), `created_at`
* **Connections:** `id`, `sender_id`, `receiver_id`, `status` (pending/accepted), `created_at`
* **Messages:** `id`, `sender_id`, `receiver_id`, `content`, `created_at`

### Community & Content Tables
* **Groups:** `id`, `name`, `university`, `intake`, `country`
* **GroupMembers:** `id`, `group_id`, `user_id`
* **Posts:** `id`, `user_id`, `content`, `category` (experience | question | advice), `created_at`
* **Marketplace:** `id`, `user_id`, `title`, `description`, `type` (job | housing | item), `location`, `price`, `created_at`

---

## 5. 🔄 Key Workflows

### A. User Matching Flow
1.  **Trigger:** User accesses the dashboard.
2.  **Query:** System filters users by `target_country`, `university`, and `intake`.
3.  **Ranking:** Results are prioritized if the `course` matches or `status` is similar.
4.  **UI:** Displays a "People you might know" list.

### B. Connection Flow
1.  User sends a "Connect" request.
2.  Backend records the entry in the `connections` table.
3.  **Unlock:** Messaging features are enabled only after the receiver accepts the request.

---

## 6. 📈 Future Improvements
* **Verification System:** "Verified Student" badges via university email or document upload.
* **Notifications:** Real-time browser/mobile alerts for engagement.
* **Mobile App:** Cross-platform version built with **React Native**.
* **Real-time Scaling:** Advanced socket management for high-volume concurrent chats.

---

## 7. ⚡ Scalability & Security

### Performance
* **Indexing:** Applied to `university`, `intake`, and `target_country` for fast matching.
* **Pagination:** Implemented for posts and marketplace listings to ensure low latency.
* **Caching:** Potential integration of **Redis** for frequently accessed match data.

### Security
* **Authentication:** Secured via **JWT (JSON Web Tokens)**.
* **Validation:** Strict input validation on all API endpoints.
* **Spam Protection:** Future phases to include email verification and rate limiting.