# Travlr Getaways Full Stack Web Application

Travlr Getaways is a full stack travel booking web application developed using the MEAN stack. The project includes a customer-facing website built with Express, HTML, CSS, JavaScript, and Handlebars templates, as well as an administrative single-page application developed with Angular. The customer site allows users to browse available travel packages, while the admin SPA provides a more interactive interface for managing trip data. This combination of server-rendered pages and a client-side SPA allowed the application to meet both public browsing and administrative management requirements.


The backend of the application is built with Node.js and Express and uses MongoDB as a NoSQL database to store travel package information. Data is exchanged between the frontend and backend using JSON through a RESTful API. As development progressed, the codebase was refactored to improve organization and maintainability, including separating API logic into controllers and creating reusable components within the Angular application. These changes improved efficiency, reduced duplication, and made the application easier to extend.


Testing was performed to verify that the frontend, backend, and database layers worked together correctly. API endpoints were tested using Postman to confirm successful GET and PUT operations and proper data persistence in MongoDB. Security was added by implementing JSON Web Token based authentication for the administrative interface, ensuring that only authorized users could modify trip data while public endpoints remained accessible. Overall, this project demonstrates the design and implementation of a secure, full stack web application using modern web development frameworks.
