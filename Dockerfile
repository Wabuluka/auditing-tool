# Stage 1: Build Vite app
FROM node:22-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with NGINX
FROM nginx:1.25-alpine

# Copy build output (Vite uses 'dist', not 'build')
COPY --from=build /app/dist /usr/share/nginx/html

# Copy Nginx config for client-side routing
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port and start NGINX
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
