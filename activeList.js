let todos = JSON.parse(localStorage.getItem("todos")) || [];
// Lấy chữ trong localStorage → đổi lại thành mảng JS
// Nếu chưa có gì trong localStorage → dùng mảng rỗng []

function add() {
    let text = document.getElementById("text").value.trim();
    if (!text) return; //dừng lại không làm nữa


    todos.push({
        text: text,
        done: false,
    }); // thêm phần tử object vào mảng todos
    // text: nội dung todo
    // done: trạng thái checkbox (mặc định là chưa tick)
    saveTodos(); // lưu vào localStorage qua hàm saveTodos() ở dưới
    render(); //về lại giao diện



    document.getElementById("text").value = "";
    document.getElementById("text").focus();
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
    let list = document.getElementById("toDoList");
    list.innerHTML = "";
    // Xóa toàn bộ todo cũ trên giao diện
    // để vẽ lại từ đầu (tránh bị lặp)

    for (let i = 0; i < todos.length; i++) {
        if(todos[i].done === true) continue; // nếu tích rồi thì bỏ qua lần lặp này
        const li = document.createElement("li"); // tạo thẻ li mới, thẻ này mới chi có trong js

        // Gán HTML bên trong cho thẻ li 
        // label: Có label → bấm vào chữ cũng tick được
        li.innerHTML = `
    
    <label> 
    <div>
        <input type="checkbox">
        <div class="textCheckbox">${todos[i].text}</div>
    </div>
    </label>
    
    `;
        //input đọc và lấy trạng thái ban đầu của box từ object luôn là chưa tích
        // todos[i] = từng phần tử trong mảng todos, render() không quan tâm người dùng vừa nhập gì,
        //  Nó chỉ quan tâm mảng todos hiện tại có gì

        const checkbox = li.querySelector("input");
        //nếu có sự thay đổi trong input thì hàm dưới sẽ hoạt động
        //và todo[i].done sẽ chuyển sang trạng thái được tích
        checkbox.addEventListener("change", function () {
            todos[i].done = true; // người dùng tích 
            // lưu trạng thái mới của checkbox
            saveTodos();
            location.reload(); //sau khi tích sẽ biến mất và chuyển sang completed
            
        });

        list.appendChild(li);
        // Gắn thẻ <li> vừa tạo vào trong <ul>
    }
}

render();
// add() chỉ chạy khi bấm nút Add, Còn render(); cuối file chạy NGAY KHI TRANG VỪA LOAD
// nên nếu không bấm nút add thì khi bấm load lại, trang sẽ trống không nếu không gọi render ở cuối