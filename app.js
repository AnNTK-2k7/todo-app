function addTask() {

    // Lấy input
    let input = document.getElementById("taskInput");

    // Lấy giá trị
    let task = input.value;

    // Kiểm tra rỗng
    if (task === "") {
        alert("Vui lòng nhập công việc");
    }
    else {

        // Tạo thẻ li
        let li = document.createElement("li");

        // Gán nội dung
        li.innerText = task;

        // Thêm vào danh sách
        document.getElementById("taskList").appendChild(li);

        // Xóa input
        input.value = "";
    }
}