import React from 'react';
import './CasesShowcase.css';

const cases = [
  { id: 1, tag: '全脸抗衰', project: 'Fotona 4D Pro', review: '做完马上就能看到下颌线紧致了，而且完全没有痛感，体验非常好！', user: '李女士，32岁' },
  { id: 2, tag: '五官精雕', project: '玻尿酸立体轮廓', review: '医生审美太高了，打完之后整个脸变立体，朋友都说我变好看了但看不出动了哪里。', user: '张女士，26岁' },
  { id: 3, tag: '肤质改善', project: '黄金微针', review: '之前的痘坑明显变浅了，皮肤也细腻了很多，素颜出门完全没压力。', user: '王女士，29岁' }
];

const CasesShowcase = () => {
  return (
    <section className="cases-showcase section-padding" id="cases">
      <div className="container">
        <h2 className="section-title">蜕变案例 / Customer Journey</h2>
        <p className="section-subtitle">见证每一次美丽的发生，分享真实的改变喜悦</p>
        
        <div className="cases-grid">
          {cases.map((c) => (
            <div key={c.id} className="case-card">
              <div className="case-images">
                <div className="case-img before"><span>Before</span></div>
                <div className="case-img after"><span>After</span></div>
              </div>
              <div className="case-info">
                <div className="case-tags">
                  <span className="case-tag highlight">{c.tag}</span>
                  <span className="case-tag">{c.project}</span>
                </div>
                <p className="case-review">"{c.review}"</p>
                <div className="case-user">- {c.user}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="cases-action text-center">
          <button className="btn-outline">查看更多案例 / View More Cases</button>
        </div>
      </div>
    </section>
  );
};

export default CasesShowcase;
