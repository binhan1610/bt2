# GIAI ĐOẠN 1: BUILD (Sử dụng Node.js để nén code)
# ---------------------------------------------------
FROM node:20-alpine AS build-stage

# Thiết lập thư mục làm việc bên TRONG container
WORKDIR /app

# Copy các file quản lý thư viện vào trước để tối ưu cache
COPY package*.json ./

# Cài đặt các thư viện cần thiết
RUN npm install

# Copy toàn bộ mã nguồn từ máy thật (Ubuntu) vào trong container
COPY . .

# Chạy lệnh build để tạo ra thư mục "build"
RUN npm run build


# GIAI ĐOẠN 2: RUN (Sử dụng Nginx để chạy web)
# ---------------------------------------------------
FROM nginx:stable-alpine

# Copy "thành phẩm" từ Giai đoạn 1 sang thư mục của Nginx
# Lưu ý: Bình dùng Create React App nên nguồn phải là /app/build
COPY --from=build-stage /app/build /usr/share/nginx/html

# Mở cổng 80 để có thể truy cập web
EXPOSE 80

# Chạy Nginx ở chế độ nền
CMD ["nginx", "-g", "daemon off;"]