'use client';
const roles = [
  { id: 1, name: '超管', desc: '系统超级管理员，拥有所有权限', userCount: 2, updateTime: '2025-01-01 00:00:00' },
  { id: 2, name: '质控专员', desc: '负责病历质控审核', userCount: 5, updateTime: '2025-06-15 09:00:00' },
  { id: 3, name: '质控医师', desc: '参与质控的医师角色', userCount: 12, updateTime: '2025-09-01 08:00:00' },
  { id: 4, name: '普通医师', desc: '普通医师，可查看自己相关病历', userCount: 48, updateTime: '2025-09-01 08:00:00' },
  { id: 5, name: '编码员', desc: '负责病案编码', userCount: 3, updateTime: '2025-10-01 09:00:00' },
];
export default function RolesPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4 flex justify-end" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>+ 新增角色</button>
      </div>
      <div className="p-4">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '角色名称', '角色描述', '关联用户数', '更新时间', '操作'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map(row => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2 font-medium" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.name}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#666' }}>{row.desc}</td>
                <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.userCount}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#999' }}>{row.updateTime}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs mr-2" style={{ color: '#1890ff' }}>权限配置</button>
                  <button className="text-xs mr-2" style={{ color: '#faad14' }}>编辑</button>
                  <button className="text-xs" style={{ color: '#ff4d4f' }}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
