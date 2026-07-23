import React, { useState } from 'react';
import './CoreServices.css';

const categories = ['皮肤抗衰 / Skin Youth', '微整注射 / Facial Sculpting', '外科整形 / Plastic Surgery', '形体管理 / Body & Wellness'];

const servicesData = [
  { id: 1, category: 0, title: '第七代热玛吉 / Thermage FLX', desc: '非侵入式抗衰，紧致提拉，无需恢复期', tags: ['紧致提拉', '非侵入'] },
  { id: 2, category: 0, title: 'Fotona 4D Pro', desc: '四维立体抗衰，改善肤质与轮廓', tags: ['全面部抗衰', '亮肤'] },
  { id: 3, category: 0, title: '超声炮 / HIFU', desc: '分层抗衰，深层提拉筋膜层', tags: ['深层提拉', 'FDA认证'] },
  { id: 4, category: 0, title: '水光针基底培植', desc: '深层补水，焕发肌肤水润光泽', tags: ['深层补水', '提亮肤色'] },
  { id: 5, category: 0, title: '皮秒激光祛斑', desc: '精准击碎黑色素，还原净白美肌', tags: ['淡斑', '嫩肤'] },
  { id: 6, category: 0, title: '黄金微针 / RF Microneedling', desc: '改善毛孔粗大与痘坑痘印', tags: ['收缩毛孔', '胶原再生'] },
  { id: 7, category: 1, title: '玻尿酸轮廓固定', desc: '立体塑颜，自然饱满', tags: ['立体轮廓', '立竿见影'] },
  { id: 8, category: 1, title: '除皱瘦脸', desc: '平复动态纹，精致小V脸', tags: ['除皱', '瘦脸'] },
];

const CoreServices = () => {
  const [activeTab, setActiveTab] = useState(0);

  const filteredServices = servicesData.filter(s => s.category === activeTab).slice(0, 6);

  return (
    <section className="core-services section-padding bg-offwhite" id="services">
      <div className="container">
        <h2 className="section-title">核心项目 / Core Services</h2>
        <p className="section-subtitle">融合尖端科技与高级审美，为您量身定制专属蜕变方案</p>
        
        <div className="services-layout">
          <div className="services-tabs">
            {categories.map((cat, index) => (
              <button 
                key={index}
                className={`tab-btn ${activeTab === index ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="services-grid">
            {filteredServices.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-img-placeholder"></div>
                <div className="service-info">
                  <h4>{service.title}</h4>
                  <p>{service.desc}</p>
                  <div className="service-tags">
                    {service.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                  <button className="btn-outline inquire-btn">询价 / Inquire Offer</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreServices;
