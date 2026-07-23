import React from 'react';
import './TrustAndEquipment.css';
import { MdVerifiedUser, MdOutlineLocalHospital, MdOutlineCleanHands, MdOutlineAttachMoney } from 'react-icons/md';

const TrustAndEquipment = () => {
  return (
    <section className="trust-equipment section-padding bg-offwhite" id="equipment">
      <div className="container">
        <h2 className="section-title">正品联盟与安全保障 / Authenticity & Safety</h2>
        <p className="section-subtitle">坚持医疗本质，我们郑重承诺：所有设备、耗材均支持扫码验真</p>
        
        <div className="pillars-grid">
          <div className="pillar-card">
            <MdVerifiedUser className="pillar-icon" />
            <h4>100% 正品保障</h4>
            <p>官方直采，支持现场开封查验</p>
          </div>
          <div className="pillar-card">
            <MdOutlineLocalHospital className="pillar-icon" />
            <h4>持证医疗团队</h4>
            <p>卫健委注册医师，平均10年以上经验</p>
          </div>
          <div className="pillar-card">
            <MdOutlineCleanHands className="pillar-icon" />
            <h4>无菌标准手术室</h4>
            <p>百级层流净化，千级无菌操作标准</p>
          </div>
          <div className="pillar-card">
            <MdOutlineAttachMoney className="pillar-icon" />
            <h4>透明消费承诺</h4>
            <p>价格公开透明，拒绝任何隐形消费</p>
          </div>
        </div>

        <div className="verify-banner glassmorphism">
          <div className="verify-content">
            <h3>四大扫码验真系统，全方位保障您的权益</h3>
            <p>包含：热玛吉官方防伪、Fotona四维防伪、乔雅登玻尿酸扫码、保妥适肉毒验真</p>
          </div>
          <button className="btn-accent verify-btn">立即扫码验真 / Scan to Verify</button>
        </div>
      </div>
    </section>
  );
};

export default TrustAndEquipment;
