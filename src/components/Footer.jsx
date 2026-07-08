import React from 'react'

const Footer = () => {
  return (
    <footer id='footer'>
      <div className="footer_inner">
        <div className="title">genie</div>
        <div className="text_wrap">
          <div className="left_wrap">
            <a href="/">
              <span>sign up</span>
              <span>→</span>
            </a>
            <p>회원가입을 하시면 댓글과 게시판 기능을 이용할 수 있습니다.</p>
          </div>
          <div className="right_wrap">
            <ul>
              <div className='social'>social</div>
              <li><a href="/">yuotubd</a></li>
              <li><a href="/">github</a></li>
              <li><a href="/">tistory</a></li>
              <li><a href="/">gsap</a></li>
              <li><a href="/">vite</a></li>
              <li><a href="/">react</a></li>
              <li><a href="/">vue</a></li>
              <li><a href="/">next</a></li>
            </ul>
          </div>
        </div>
        <div className="footer_copy">
          <p>&#169;2026 GENIE</p>
          <p>비상업용이며 포트폴리오로 제작하였습니다.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
