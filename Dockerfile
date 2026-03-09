# Use a small official Node image
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy only package.json first (better caching in CI)
COPY package.json ./

# Install dependencies strictly from package.json
RUN npm install

# Copy the rest of the project
COPY . .

# Run test suite by default (CI-style)
CMD ["npm", "test"]
