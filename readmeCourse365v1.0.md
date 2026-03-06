# README: Ionic Course365 Landing Page (v1.0)

## 1. Mô Tả Dự Án 

Dự án **Ionic Course365 Landing Page** là một trang đích (landing page) đơn giản, được xây dựng theo yêu cầu của để trình bày giao diện người dùng (UI) cho một nền tảng học tập trực tuyến.

Mục tiêu chính là sử dụng **Bootstrap 4** để tạo một giao diện hiện đại, đáp ứng (responsive), bao gồm các khối nội dung cơ bản: Header (thanh điều hướng), Slide Content (khối quảng cáo chính), Courses Content (danh sách khóa học) và Footer.

## 2. Các Chức Năng Chính (Giao Diện) 

Dự án được hoàn thành thông qua 4 nhiệm vụ chính:

### 2.1. Task 45.20: Tạo Khối Menu (Header)

Thanh điều hướng cố định (fixed-top) với logo, các liên kết điều hướng (Home, Browse courses, About Us) và chức năng tìm kiếm khóa học.
* **Browse courses** và **About Us** có menu con (dropdown).



---

### 2.2. Task 45.30: Tạo Khối Slide Content

Đây là phần quảng cáo chính, được điều chỉnh để ảnh cô gái căn sát thanh Header và văn bản căn chỉnh gọn gàng bên trái.
* Chứa tiêu đề lớn, đoạn mô tả, và hai nút hành động (Browse Courses, Become an Instructor).



![giao diện web](/images/readme%20image/Header%20-%20Navbar%20menu.png/)


---

### 2.3. Task 45.40: Tạo Khối Courses Content

Khối này sử dụng **JavaScript** để tự động tạo và hiển thị các thẻ khóa học (Course Card) từ dữ liệu `gCoursesDB`.
Các khóa học được phân loại thành 3 mục:
* **Recommended to you**
![giao diện web](/images/readme%20image/Courses%20content%20Recommended%20to%20you%20.png)
* **Most Popular**
![giao diện web](/images/readme%20image/Most%20Popular.png)
* **Trending**
![giao diện web](/images/readme%20image/Trending.png)

Mỗi thẻ khóa học hiển thị đầy đủ thông tin về tên khóa học, giảng viên, giá, cấp độ (Level), thời lượng (`far fa-clock`), và icon Bookmark (`far fa-bookmark`).



---

### 2.4. Task 45.50: Tạo Khối Footer

Footer có nền trắng (`bg-white`) và được chia thành hai phần chính trên cùng một hàng:
* **Bên trái:** Thông báo bản quyền (`© 2021 Ionic Course365. All Rights Reserved.`).
* **Bên phải:** Các liên kết điều hướng (Privacy, Terms, Feedback, Support) với chữ màu xanh dương.
![giao diện web](/images/readme%20image/footer.png)



## 3. Công Nghệ Sử Dụng 

| Công nghệ | Mục đích |
|---|---|
| **HTML5** | Xây dựng cấu trúc trang. |
| **CSS3** | Định kiểu giao diện. |
| **Bootstrap 4** | Framework chính để xây dựng giao diện đáp ứng (responsive design) và các component (Navbar, Jumbotron, Card). |
| **JavaScript/jQuery** | Xử lý logic hiển thị dữ liệu (data rendering), tự động tạo các Course Card từ dữ liệu `gCoursesDB`. |
| **Font Awesome 5** | Cung cấp các icon (ví dụ: `far fa-clock`, `far fa-bookmark`). |