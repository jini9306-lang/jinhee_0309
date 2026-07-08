const link = () => {
  document.querySelectorAll('a[href^="#"]').forEach((el)=>{
    el.addEventListener("click",function(e){
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if(targetElement){
            targetElement.scrollIntoView({behavior:"smooth"})
        }
        // targetElement : null 값일 때만 거진
        // targetElement.scrollIntoView() : 특정요소 (targetElement)가 화면에 보이도록 브라우저를 스크롤로 이동해주는 메서드
    })
  })

}

// url:"#intro",

export default link
//   ^= : ~로 시작되는
// ^="#" : #으로 시작하는 값을 찾기
// ^="#intro" : #intro로 시작하는 값을 찾기
// $=".png" : .png로 끝나는 값을 찾기
// *="mbc" : .mbc를 포함하는 값을 찾기