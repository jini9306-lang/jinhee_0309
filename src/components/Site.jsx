import React from 'react'

const siteText=[
  {
    text:["Make","Site compliant with","mbc academy"],
    title : "2차 개인 포트폴리오",
    code : "https://www.naver.com/",
    view : "https://chatgpt.com/?utm_source=google&utm_medium=paid_search&utm_campaign=GOOG_C_SEM_GBR_Core_CHT_BAU_ACQ_PER_MIX_ALL_APAC_KR_KO_120624&c_id=21990694068&c_agid=183521100387&c_crid=793872436076&c_kwid={keywordid}&c_ims=&c_pms=9195873&c_nw=g&c_dvc=c&gad_source=1&gad_campaignid=21990694068&gbraid=0AAAAA-I0E5c94hDCXuA7ZUE7VQ-l2Bw5l&gclid=EAIaIQobChMIwsDjudCWkwMVeH4PAh3d-CT3EAAYASAAEgK20fD_BwE",
    info : ["site coding","제작기간 : 3일","사용 프로그램 : html, CSS3, javascript, react 등.."]
  },
  {
    text:["Make2","Site compliant with2","mbc academy2"],
    title : "2차 팀 프로젝트",
    code : "/",
    view : "/",
    info : ["site coding","제작기간 : 5일","사용 프로그램 : html, CSS3, javascript, react 등.."]
  },
  {
    text:["Make3","Site compliant with3","mbc academy3"],
    title : "1차 팀 프로젝트",
    code : "https://genie655.dothome.co.kr/loop/404 ppt.pdf",
    view : "https://genie655.dothome.co.kr/loop/",
    info : ["site coding","제작기간 : 5일","사용 프로그램 : html, CSS3, javascript, react 등.."]
  },
  {
    text:["Make4","Site compliant with4","mbc academy4"],
    title : "1차 개인 포트폴리오",
    code : "https://genie655.dothome.co.kr/badasum/view.pdf",
    view : "https://genie655.dothome.co.kr/badasum/",
    info : ["site coding","제작기간 : 5일","사용 프로그램 : html, CSS3, javascript, react 등.."]
  },
]

const Site = () => {
  return (
    <section id='site'>
      <div className="site_inner">
        <h2 className='site_title'>
          Site coding <em>나의 작품들</em>
        </h2>
        <section className='site_wrap'>
          {siteText.map((site,key)=>(
            <article className={`site_item s${key+1}`} key={key}>
              <span className='num'>{key+1}.</span>
              <article className='text'>
                <div>{site.text[0]}</div>
                <div>{site.text[1]}</div>
                <div>{site.text[2]}</div>
              </article>
              <h3 className='title'>{site.title}</h3>
              <article className='btn'>
                <a href={site.code}>code</a>
                <a href={site.view}>view</a>
              </article>
              <article className='info'>
                <span>{site.info[0]}</span>
                <span>{site.info[1]}</span>
                <span>{site.info[2]}</span>
              </article>
            </article>
          ))}
          
        </section>
      </div>
    </section>
  )
}

export default Site
