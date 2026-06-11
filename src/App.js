import React, { useEffect, useState } from 'react';
import './App.css';

const MAX_IMAGE_SIZE = 1024 * 1024;

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imageName, setImageName] = useState('');
  const [preview, setPreview] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [originalImageUrl, setOriginalImageUrl] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    return () => {
      products.forEach((p) => p.imageUrl && URL.revokeObjectURL(p.imageUrl));
    };
  }, [products]);
  useEffect(() => {
    if (!imageFile) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(imageFile);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Nombre obligatorio';
    const s = Number(stock);
    if (stock === '' || Number.isNaN(s) || s < 0) e.stock = 'Stock debe ser número entero >= 0';
    if (imageFile && imageFile.size > MAX_IMAGE_SIZE) e.image = 'Imagen debe ser menor a 1 MB';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleImageChange = (e) => {
    const f = e.target.files && e.target.files[0];
    setImageFile(f || null);
    setImageName(f ? f.name : '');
  };
  const handleAddProduct = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    if (editingId) {
      const imageUrl = imageFile ? URL.createObjectURL(imageFile) : originalImageUrl || null;
      const updatedProduct = {
        id: editingId,
        name: name.trim(),
        description: description.trim(),
        stock: Number(stock),
        imageUrl,
      };
      setProducts((prev) => prev.map((p) => (p.id === editingId ? updatedProduct : p)));
      if (imageFile && originalImageUrl) URL.revokeObjectURL(originalImageUrl);
      setEditingId(null);
      setOriginalImageUrl(null);
    } else {
      const imageUrl = imageFile ? URL.createObjectURL(imageFile) : null;
      const newProduct = {
        id: Date.now(),
        name: name.trim(),
        description: description.trim(),
        stock: Number(stock),
        imageUrl,
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setName('');
    setDescription('');
    setStock('');
    setImageFile(null);
    setImageName('');
    setPreview(null);
    setErrors({});
    const input = document.getElementById('image-input');
    if (input) input.value = '';
  };

  const handleEditSelect = (product) => {
    setEditingId(product.id);
    setName(product.name || '');
    setDescription(product.description || '');
    setStock(String(product.stock ?? ''));
    setPreview(product.imageUrl || null);
    setOriginalImageUrl(product.imageUrl || null);
    setImageFile(null);
    setImageName('');
    setErrors({});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setOriginalImageUrl(null);
    setName('');
    setDescription('');
    setStock('');
    setImageFile(null);
    setImageName('');
    setPreview(null);
    setErrors({});
    const input = document.getElementById('image-input');
    if (input) input.value = '';
  };

  const handleDelete = (id) => {
    const p = products.find((x) => x.id === id);
    if (p && p.imageUrl) URL.revokeObjectURL(p.imageUrl);
    setProducts((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">TechZone Store</h1>
        <div className="count-badge">Productos: {products.length}</div>
      </header>

      <form onSubmit={handleAddProduct}>
        <div className="form-row">
          <div style={{ flex: 1 }}>
            <div className="field-label">Nombre</div>
            <input
              type="text"
              placeholder="Nombre del producto"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <div className="errors">{errors.name}</div>}
          </div>

          <div style={{ width: 180 }}>
            <div className="field-label">Imagen (max 1MB)</div>
            <input id="image-input" type="file" accept="image/*" onChange={handleImageChange} />
            <label className="file-chooser" htmlFor="image-input">
              <span className="file-chooser-btn">Seleccionar archivo</span>
              <span className="file-chooser-text">{imageName || 'Ningún archivo seleccionado'}</span>
            </label>
            {errors.image && <div className="errors">{errors.image}</div>}
            <div style={{ marginTop: 8 }}>
              <div className="preview">
                {preview ? <img src={preview} alt="preview" /> : <div className="muted">Sin imagen</div>}
              </div>
            </div>
          </div>
        </div>

        <div className="form-row">
          <div style={{ flex: 1 }}>
            <div className="field-label">Descripción</div>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descripción del producto (opcional)" />
          </div>

          <div style={{ width: 180 }}>
            <div className="field-label">Stock</div>
            <input type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} />
            {errors.stock && <div className="errors">{errors.stock}</div>}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" type="submit">{editingId ? 'Actualizar producto' : 'Agregar producto'}</button>
          {editingId ? (
            <>
              <button type="button" className="btn secondary" onClick={handleCancelEdit}>Cancelar</button>
            </>
          ) : (
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setName('');
                setDescription('');
                setStock('');
                setImageFile(null);
                setImageName('');
                setPreview(null);
                setErrors({});
                const input = document.getElementById('image-input');
                if (input) input.value = '';
              }}
            >
              Limpiar
            </button>
          )}
        </div>
      </form>

      <section className="product-list">
        {products.map((p) => (
          <article className="card" key={p.id}>
            <div className="media">{p.imageUrl && <img src={p.imageUrl} alt={p.name} />}</div>
            <div className="meta">
              <div>
                <div className="title">{p.name}</div>
                <div className="muted">{p.description || <em>Sin descripción</em>}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="price">Stock: <strong>{p.stock}</strong></div>
              </div>
            </div>
            <div className="actions">
              <button className="btn secondary" onClick={() => handleEditSelect(p)}>Editar</button>
              <button className="btn negative" onClick={() => handleDelete(p.id)}>Eliminar</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default App;
