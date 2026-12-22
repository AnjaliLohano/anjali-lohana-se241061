# Name: Anjali Lohana
# Roll No: SE241061
# DevOps - Lecture 08: CI/CD + GitHub Actions

FROM node:24-alpine

# The app shows these two values in the browser
ENV STUDENT_NAME="Anjali Lohana"
ENV ROLL_NO="SE241061"

WORKDIR /app

COPY package.json ./
RUN npm install

COPY app.js ./

EXPOSE 3000

CMD ["node", "app.js"]
