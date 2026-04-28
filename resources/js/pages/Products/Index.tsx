import { useForm } from '@inertiajs/react';

export default function Index({ products }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        price: '',
        is_active: true,
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('products.store'), {
            onSuccess: () => reset(),
        });
    }

    function handleDelete(id) {
        if (confirm('Видалити цей товар?')) {
            router.delete(route('products.destroy', id));
        }
    }

    return (
        <div style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: '0 20px' }}>
            <h1 style={{ fontSize: 26, marginBottom: 24, color: '#1e3a5f' }}>
                Управління товарами
            </h1>

            {/* ───── Форма додавання ───── */}
            <div style={{
                background: '#f8fafc', border: '1px solid #dde3ec',
                borderRadius: 8, padding: 24, marginBottom: 36,
            }}>
                <h2 style={{ fontSize: 18, marginBottom: 16, color: '#334155' }}>
                    Додати новий товар
                </h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        {/* Назва */}
                        <div>
                            <label style={labelStyle}>Назва товару *</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                style={inputStyle(errors.name)}
                                placeholder="Введіть назву товару"
                            />
                            {errors.name && <p style={errorStyle}>{errors.name}</p>}
                        </div>

                        {/* Ціна */}
                        <div>
                            <label style={labelStyle}>Ціна (грн) *</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.price}
                                onChange={e => setData('price', e.target.value)}
                                style={inputStyle(errors.price)}
                                placeholder="0.00"
                            />
                            {errors.price && <p style={errorStyle}>{errors.price}</p>}
                        </div>

                        {/* Опис */}
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={labelStyle}>Опис</label>
                            <textarea
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                rows={3}
                                style={{ ...inputStyle(errors.description), resize: 'vertical' }}
                                placeholder="Введіть опис товару (необов'язково)"
                            />
                            {errors.description && <p style={errorStyle}>{errors.description}</p>}
                        </div>

                        {/* Активність */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <input
                                type="checkbox"
                                id="is_active"
                                checked={data.is_active}
                                onChange={e => setData('is_active', e.target.checked)}
                                style={{ width: 16, height: 16 }}
                            />
                            <label htmlFor="is_active" style={{ fontSize: 14, color: '#374151', cursor: 'pointer' }}>
                                Активний товар
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        style={{
                            marginTop: 20, padding: '10px 24px',
                            background: processing ? '#9ca3af' : '#2563eb',
                            color: '#fff', border: 'none', borderRadius: 6,
                            fontSize: 14, fontWeight: 600, cursor: processing ? 'not-allowed' : 'pointer',
                        }}
                    >
                        {processing ? 'Збереження...' : '+ Додати товар'}
                    </button>
                </form>
            </div>

            {/* ───── Таблиця товарів ───── */}
            <h2 style={{ fontSize: 18, marginBottom: 12, color: '#334155' }}>
                Список товарів ({products.length})
            </h2>

            {products.length === 0 ? (
                <p style={{ color: '#6b7280', fontStyle: 'italic' }}>
                    Товарів ще не додано. Скористайтесь формою вище.
                </p>
            ) : (
                <table style={{
                    width: '100%', borderCollapse: 'collapse',
                    background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8,
                    overflow: 'hidden',
                }}>
                    <thead>
                        <tr style={{ background: '#1e3a5f', color: '#fff' }}>
                            <th style={thStyle}>ID</th>
                            <th style={thStyle}>Назва</th>
                            <th style={thStyle}>Опис</th>
                            <th style={thStyle}>Ціна (грн)</th>
                            <th style={thStyle}>Статус</th>
                            <th style={thStyle}>Дії</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product, i) => (
                            <tr key={product.id}
                                style={{ background: i % 2 === 0 ? '#f8fafc' : '#fff' }}>
                                <td style={tdStyle}>{product.id}</td>
                                <td style={{ ...tdStyle, fontWeight: 600 }}>{product.name}</td>
                                <td style={{ ...tdStyle, color: '#6b7280', maxWidth: 220 }}>
                                    {product.description || '—'}
                                </td>
                                <td style={tdStyle}>{Number(product.price).toFixed(2)}</td>
                                <td style={tdStyle}>
                                    <span style={{
                                        padding: '2px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600,
                                        background: product.is_active ? '#dcfce7' : '#fee2e2',
                                        color: product.is_active ? '#15803d' : '#b91c1c',
                                    }}>
                                        {product.is_active ? 'Активний' : 'Неактивний'}
                                    </span>
                                </td>
                                <td style={tdStyle}>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        style={{
                                            padding: '4px 12px', background: '#ef4444',
                                            color: '#fff', border: 'none', borderRadius: 4,
                                            fontSize: 13, cursor: 'pointer',
                                        }}
                                    >
                                        Видалити
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

/* ── Допоміжні стилі ── */
const labelStyle = {
    display: 'block', marginBottom: 6,
    fontSize: 13, fontWeight: 600, color: '#374151',
};

const inputStyle = (hasError) => ({
    width: '100%', padding: '8px 12px', boxSizing: 'border-box',
    border: `1px solid ${hasError ? '#ef4444' : '#d1d5db'}`,
    borderRadius: 6, fontSize: 14, outline: 'none',
    background: hasError ? '#fff5f5' : '#fff',
});

const errorStyle = {
    marginTop: 4, fontSize: 12,
    color: '#dc2626', fontStyle: 'italic',
};

const thStyle = {
    padding: '12px 14px', textAlign: 'left',
    fontSize: 13, fontWeight: 600,
};

const tdStyle = {
    padding: '10px 14px', fontSize: 13,
    borderTop: '1px solid #e2e8f0', verticalAlign: 'middle',
};
