//找到按钮和菜单
const btn = document.querySelector('.btn-menu');/*选择元素，根据 CSS 选择器找到 HTML 元素*/
const nav = document.querySelector('.main-nav');

//버튼을 클리하면
btn.addEventListener('click',() => {/*监听点击事件，当按钮被点击时，执行大括号里的代码*/
    //nav 요소의 클래스에 dpen-menu를 토급한다. 
    nav.classList.toggle('open-menu');
    /*切换 class，- 如果没有 open-menu，就添加；如果已有 open-menu，就删除*/


//만약 btn 요소의 innerHTML이 'Menu'인 경우,
    if (btn.innerHTML === 'Menu'){
        //btn 요소의 innerHTML을 'Close'로 변경
        btn.innerHTML = 'Close';/*将按钮文字改成 Close*/
    }
    else{
        //btn 요소의 innerHTML을 'Menu'로 변경
        btn.innerHTML = 'Menu'
    }

});
