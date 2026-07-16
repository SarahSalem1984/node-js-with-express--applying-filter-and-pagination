# Product API

A simple RESTful API built with Node.js, Express, and MongoDB to manage a collection of products with support for filtering and pagination.

---

## Features

- Retrieve list of products
- Filter products by category, price range, and stock status
- Paginate results for efficient data handling
- Sample data seeding for initial setup

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose

---

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) (version 14.x or higher)
- [MongoDB](https://www.mongodb.com/) (local or cloud)

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd your-project-folder
      
Install dependencies:


          
            
            
          
          npm install
      
Create a .env file in the root directory and add your MongoDB connection string:


          
            
            
          
          MONGODB_URI=your_mongodb_connection_string
      
Run the application:


          
            
            
          
          npm start
      The server will start at http://localhost:3000.

Usage
Get products with optional filters and pagination

          
            
            
          
          GET http://localhost:3000/api/v1/products?page=1&limit=10&category=electronics&minPrice=50&maxPrice=1000&inStock=true
      Query Parameters:

page (default: 1)
limit (default: 10)
category (optional)
minPrice (optional)
maxPrice (optional)
inStock (true/false, optional)


Sample Data
The app seeds sample products data on startup if the collection is empty.

License
This project is licensed under the MIT License.