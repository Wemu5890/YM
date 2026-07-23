import React, { useState } from 'react';
import './ExpertTeam.css';

const departments = ['全部 / All', '皮肤科 / Skin Dept', '注射科 / Injection Dept', '外科 / Surgical Dept'];

const doctors = [
  { id: 1, name: 'Dr. Sarah Lin', title: '首席抗衰专家 / Chief Expert', exp: '15年临床经验', dept: 1, specialties: ['热玛吉', 'Fotona 4D', '非侵入抗衰'] },
  { id: 2, name: 'Dr. Michael Chen', title: '微整注射院长 / Dean of Injection', exp: '20年临床经验', dept: 2, specialties: ['全脸轮廓固定', '高定注射', '幼态脸打造'] },
  { id: 3, name: 'Dr. Elena Wang', title: '高级皮肤科医师 / Senior Dermatologist', exp: '12年临床经验', dept: 1, specialties: ['光电美肤', '黄褐斑综合治疗', '敏感肌修复'] },
  { id: 4, name: 'Dr. James Liu', title: '整形外科主任 / Surgical Director', exp: '25年临床经验', dept: 3, specialties: ['眼鼻综合', '面部年轻化手术', '体雕塑形'] },
];

const ExpertTeam = () => {
  const [activeDept, setActiveDept] = useState(0);

  const filteredDoctors = activeDept === 0 ? doctors : doctors.filter(d => d.dept === activeDept);

  return (
    <section className="expert-team section-padding" id="doctors">
      <div className="container">
        <h2 className="section-title">权威专家团队 / Expert Doctor Team</h2>
        <p className="section-subtitle">汇聚行业顶尖医疗资源，以专业守护您的美丽与安全</p>
        
        <div className="filter-tabs">
          {departments.map((dept, index) => (
            <button 
              key={index}
              className={`filter-btn ${activeDept === index ? 'active' : ''}`}
              onClick={() => setActiveDept(index)}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-portrait">
                <div className="portrait-placeholder"></div>
              </div>
              <div className="doctor-info">
                <h3 className="doctor-name">{doctor.name}</h3>
                <p className="doctor-title">{doctor.title}</p>
                <span className="exp-badge">{doctor.exp}</span>
                <ul className="specialties-list">
                  {doctor.specialties.map((spec, idx) => (
                    <li key={idx}>{spec}</li>
                  ))}
                </ul>
                <div className="doctor-actions">
                  <button className="btn-outline doc-btn">查看主页</button>
                  <button className="btn-accent doc-btn">预约专家</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertTeam;
