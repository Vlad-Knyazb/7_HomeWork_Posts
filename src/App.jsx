import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.scss'

const App = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      try {
        const response = await axios.get('https://dummyjson.com/posts')
        setPosts(response.data.posts)
        console.log('Посты загружены:', response.data.posts)
      } catch (error) {
        console.error('Ошибка при загрузке:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!title.trim() || !body.trim()) {
      setError('Заполните все поля')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const response = await axios.post('https://dummyjson.com/posts/add', {
        title: title,
        body: body,
        userId: 1,
      })
      
      setPosts([response.data, ...posts])
      setTitle('')
      setBody('')
      alert('Пост успешно создан!')
    } catch (error) {
      console.error('Ошибка при отправке:', error)
      setError('Не удалось создать пост')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = (id) => {
    setPosts(posts.filter(post => post.id !== id))
  }

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">
      <h1>Мои посты</h1>
      
      <div className="form-container">
        <h2>Создать новый пост</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Заголовок"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={submitting}
          />
          
          <textarea
            placeholder="Текст поста"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows="4"
            disabled={submitting}
          />
          
          {error && <div className="error">{error}</div>}
          
          <button type="submit" disabled={submitting}>
            {submitting ? 'Отправка...' : 'Опубликовать'}
          </button>
        </form>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Поиск по заголовку..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span>Найдено: {filteredPosts.length}</span>
      </div>

      {loading ? (
        <div className="loading">Загрузка...</div>
      ) : (
        <div className="posts-list">
          {filteredPosts.map(post => (
            <div key={post.id} className="post-card">
              <div className="post-header">
                <h3>{post.title}</h3>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(post.id)}
                >
                  Удалить
                </button>
              </div>
              <p>{post.body}</p>
              <div className="post-footer">
                <span>ID: {post.id}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App