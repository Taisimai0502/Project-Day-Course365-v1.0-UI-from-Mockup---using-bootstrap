var gCoursesDB = {
    description: "This DB includes all courses in system",
    courses: [
        {
            id: 1,
            courseCode: "FE_WEB_ANGULAR_101",
            courseName: "How to easily create a website with Angular",
            price: 750,
            discountPrice: 600,
            duration: "3h 56m",
            level: "Beginner",
            coverImage: "images/courses/course-angular.jpg",
            teacherName: "Morris Mccoy",
            teacherPhoto: "images/teacher/morris_mccoy.jpg",
            isPopular: false,
            isTrending: true
        },
        {
            id: 2,
            courseCode: "BE_WEB_PYTHON_301",
            courseName: "The Python Course: build web application",
            price: 1050,
            discountPrice: 900,
            duration: "4h 30m",
            level: "Advanced",
            coverImage: "images/courses/course-python.jpg",
            teacherName: "Claire Robertson",
            teacherPhoto: "images/teacher/claire_robertson.jpg",
            isPopular: false,
            isTrending: true
        },
        {
            id: 5,
            courseCode: "FE_WEB_GRAPHQL_104",
            courseName: "GraphQL: introduction to graphQL for beginners",
            price: 850,
            discountPrice: 650,
            duration: "2h 15m",
            level: "Intermediate",
            coverImage: "images/courses/course-graphql.jpg",
            teacherName: "Ted Hawkins",
            teacherPhoto: "images/teacher/ted_hawkins.jpg",
            isPopular: true,
            isTrending: false
        },
        {
            id: 6,
            courseCode: "FE_WEB_JS_210",
            courseName: "Getting Started with JavaScript",
            price: 550,
            discountPrice: 300,
            duration: "3h 34m",
            level: "Beginner",
            coverImage: "images/courses/course-javascript.jpg",
            teacherName: "Ted Hawkins",
            teacherPhoto: "images/teacher/ted_hawkins.jpg",
            isPopular: true,
            isTrending: true
        },
        {
            id: 8,
            courseCode: "FE_WEB_CSS_111",
            courseName: "CSS: ultimate CSS course from beginner to advanced",
            price: 750,
            discountPrice: 600,
            duration: "3h 56m",
            level: "Beginner",
            coverImage: "images/courses/course-css.jpg",
            teacherName: "Juanita Bell",
            teacherPhoto: "images/teacher/juanita_bell.jpg",
            isPopular: true,
            isTrending: true
        },
        {
            id: 9,
            courseCode: "FE_WEB_WORDPRESS_111",
            courseName: "Complete Wordpress themes & plugins",
            price: 1050,
            discountPrice: 900,
            duration: "4h 30m",
            level: "Intermediate",
            coverImage: "images/courses/course-wordpress.jpg",
            teacherName: "Clevaio Simon",
            teacherPhoto: "images/teacher/clevaio_simon.jpg",
            isPopular: true,
            isTrending: false
        },
        {
            id: 10,
            courseCode: "FE_UIUX_COURSE_211",
            courseName: "Thinkful UX/UI Design Bootcamp",
            price: 950,
            discountPrice: 700,
            duration: "5h 30m",
            level: "Advanced",
            coverImage: "images/courses/course-uiux.jpg",
            teacherName: "Juanita Bell",
            teacherPhoto: "images/teacher/juanita_bell.jpg",
            isPopular: false,
            isTrending: false
        },
        {
            id: 11,
            courseCode: "FE_WEB_REACRJS_210",
            courseName: "Front-End Web Development with ReactJs",
            price: 1100,
            discountPrice: 850,
            duration: "6h 20m",
            level: "Advanced",
            coverImage: "images/courses/course-reactjs.jpg",
            teacherName: "Ted Hawkins",
            teacherPhoto: "images/teacher/ted_hawkins.jpg",
            isPopular: true,
            isTrending: true
        },
        {
            id: 12,
            courseCode: "FE_WEB_BOOTSTRAP_101",
            courseName: "Bootstrap 4 Crash Course | Website Build & Deploy",
            price: 750,
            discountPrice: 600,
            duration: "3h 15m",
            level: "Intermediate",
            coverImage: "images/courses/course-bootstrap.png",
            teacherName: "Juanita Bell",
            teacherPhoto: "images/teacher/juanita_bell.jpg",
            isPopular: true,
            isTrending: false
        },
        {
            id: 14,
            courseCode: "FE_WEB_RUBYONRAILS_310",
            courseName: "The Complete Ruby on Rails Developer Course",
            price: 2050,
            discountPrice: 1450,
            duration: "8h 30m",
            level: "Advanced",
            coverImage: "images/courses/course-rubyonrails.png",
            teacherName: "Claire Robertson",
            teacherPhoto: "images/teacher/claire_robertson.jpg",
            isPopular: false,
            isTrending: true
        }
    ]
}
/**
 * Hàm tạo thẻ HTML cho một khóa học duy nhất (Course Card)
 * @param {object} course - Đối tượng khóa học từ gCoursesDB
 * @returns {string} HTML markup của thẻ khóa học
 */
function createCourseCard(course) {
    // 1. Xử lý phần giá
    let priceHtml = '';
    if (course.discountPrice && course.discountPrice < course.price) {
        priceHtml = `<span class="text-info font-weight-bold mr-2">$${course.discountPrice}</span>
                     <span class="text-muted"><del>$${course.price}</del></span>`;
    } else {
        priceHtml = `<span class="text-info font-weight-bold">$${course.price}</span>`;
    }

    // 2. Xử lý icon Level (dựa trên mô tả Level ở hình mẫu)
    let levelIconClass = '';
    switch(course.level) {
        case 'Beginner':
            levelIconClass = 'bg-success';
            break;
        case 'Intermediate':
            levelIconClass = 'bg-warning';
            break;
        case 'Advanced':
            levelIconClass = 'bg-danger';
            break;
        default:
            levelIconClass = 'bg-secondary';
    }

    // Lấy tên công nghệ từ courseCode (ví dụ: FE_WEB_ANGULAR_101 -> ANGULAR)
    const technologyName = course.courseCode.split('_')[2] || 'Course';

    return `
        <div class="col-xl-3 col-md-6 mb-4">
            <div class="card h-100 shadow-sm course-card">
                <div class="card-img-container position-relative">
                    <img class="card-img-top" src="${course.coverImage}" alt="${course.courseName}">
                    <div class="course-tags position-absolute w-100 p-2 d-flex justify-content-between align-items-center">
                         <span class="badge badge-light text-dark font-weight-bold">${technologyName}</span>
                         <span class="badge ${levelIconClass} text-white">${course.level}</span>
                    </div>
                </div>
                
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title text-dark font-weight-bold mb-2">${course.courseName}</h6>
                    
                    <div class="teacher-info d-flex align-items-center mb-2 mt-auto">
                        <img src="${course.teacherPhoto}" alt="${course.teacherName}" class="rounded-circle mr-2" style="width: 30px; height: 30px; object-fit: cover;">
                        <small class="text-muted">${course.teacherName}</small>
                    </div>

                    <div class="d-flex justify-content-between align-items-center border-top pt-2">
                        <div class="time-level small text-muted">
                            <i class="far fa-clock mr-1"></i> ${course.duration} 
                        </div>
                        <div class="price-bookmark d-flex align-items-center">
                            <div class="price-section mr-3">
                                ${priceHtml}
                            </div>
                            <i class="far fa-bookmark text-muted"></i> 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Hàm lọc và hiển thị khóa học (Giữ nguyên)
 */
function renderCourses() {
    const allCourses = gCoursesDB.courses;
    
    // Lấy 4 khóa học đầu tiên cho Recommended (Giả định)
    const recommendedCourses = allCourses.slice(0, 4); 
    
    // Lọc các khóa học phổ biến (isPopular: true)
    const popularCourses = allCourses.filter(course => course.isPopular).slice(0, 4); 
    
    // Lọc các khóa học thịnh hành (isTrending: true)
    const trendingCourses = allCourses.filter(course => course.isTrending).slice(0, 4);

    // Hàm chung để hiển thị
    function displayCourses(courses, elementId) {
        const container = document.getElementById(elementId);
        if (container) {
            let html = '';
            courses.forEach(course => {
                html += createCourseCard(course);
            });
            container.innerHTML = html;
        }
    }

    // Hiển thị ra giao diện
    displayCourses(recommendedCourses, 'recommended-courses');
    displayCourses(popularCourses, 'popular-courses');
    displayCourses(trendingCourses, 'trending-courses');
}

// Gọi hàm renderCourses khi DOM đã tải xong
$(document).ready(function() {
    renderCourses();
});