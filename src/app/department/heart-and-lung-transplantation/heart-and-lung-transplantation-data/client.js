'use client';

import style from './style.module.css'

export default function Client() {
  return (
  <>
  <section  className={`common_section`}>
    <div className={`container section_container column`}>
      <div className="top_heading left">
      <h1 className="common_heading">Heart and Lung Transplantation Data</h1>
    
    <div className={style.table_wrapper}>
  <table>
    <thead>
      <tr>
        <th>Year</th>
        <th>Lung Transplants</th>
        <th>Heart Transplants</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>2021</td><td>0</td><td>3</td></tr>
      <tr><td>2022</td><td>0</td><td>3</td></tr>
      <tr><td>2023</td><td>2</td><td>1</td></tr>
      <tr><td>2024</td><td>1</td><td>2</td></tr>
      <tr><td>2025</td><td>1</td><td>0</td></tr>
    </tbody>
  </table>
</div>

</div>
    </div>
  </section>
  
  </>
  );
}
