import { useEffect, useMemo, useState } from 'react'
import { Icon, toast } from './components/ui'
const names = ['ArrowDown','ArrowUpRight','Bell','Bookmark','Check','Compass','Eye','Flame','Heart','Image','Layers3','LogIn','MessageCircle','MoreHorizontal','Plus','Search','Send','Settings2','Sparkles','UserRound','Users','X']
const glyph = name => props => <Icon name={name} {...props}/>
const [ArrowDown,ArrowUpRight,Bell,Bookmark,Check,Compass,Eye,Flame,Heart,Image,Layers3,LogIn,MessageCircle,MoreHorizontal,Plus,Search,Send,Settings2,Sparkles,UserRound,Users,X] = names.map(glyph)
import { authApi, setAccessToken } from './services/api'
import './App.css'

const stories = [
  { name: 'Mika', handle: '@mikawaves', image: 'photo-1534528741775-53994a69daeb', tint: '#a7a6ed' },
  { name: 'Noah', handle: '@noah.frames', image: 'photo-1500648767791-00dcc994a43e', tint: '#e28d62' },
  { name: 'Jun', handle: '@junstudies', image: 'photo-1531123897727-8f129e1688ce', tint: '#80b7a3' },
  { name: 'Ari', handle: '@aridraws', image: 'photo-1506794778202-cad84cf45f1d', tint: '#dd94bd' },
  { name: 'Sora', handle: '@sorainmotion', image: 'photo-1524504388940-b1c1722653e1', tint: '#dbad72' },
]

const initialPosts = [
  { id: 1, name: 'Mika Tanaka', handle: '@mikawaves', time: '12 min ago', avatar: 'photo-1534528741775-53994a69daeb', text: 'Somewhere between the last train and the first light. Tokyo never really sleeps — it just changes its rhythm. ✦', image: 'photo-1519608487953-e999c86e7455', location: 'Shinjuku, Tokyo', likes: 284, replies: 32, tag: 'VISUAL DIARY', liked: false },
  { id: 2, name: 'Noah Williams', handle: '@noah.frames', time: '38 min ago', avatar: 'photo-1500648767791-00dcc994a43e', text: 'A quiet reminder to leave room for the things you haven’t imagined yet.', image: 'photo-1470252649378-9c29740c9fa8', location: 'Dolomites, Italy', likes: 156, replies: 18, tag: 'FIELD NOTES', liked: false },
  { id: 3, name: 'Jun Park', handle: '@junstudies', time: '1 hr ago', avatar: 'photo-1531123897727-8f129e1688ce', text: 'Collected a few fragments from the week. The beautiful things are usually hiding in the in-between.', image: null, location: 'Seoul, South Korea', likes: 98, replies: 11, tag: 'THOUGHTS', liked: false },
]

const img = (id, width = 100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function App() {
  const [posts, setPosts] = useState(initialPosts)
  const [activeNav, setActiveNav] = useState('For you')
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [user, setUser] = useState(() => { try { return JSON.parse(sessionStorage.getItem('ta-user')) } catch { return null } })
  const [query, setQuery] = useState('')
  const [compose, setCompose] = useState('')
  const [showComposer, setShowComposer] = useState(false)
  const filteredPosts = useMemo(() => posts.filter(post => `${post.name} ${post.text} ${post.tag}`.toLowerCase().includes(query.toLowerCase())), [posts, query])

  function toggleLike(id) {
    setPosts(current => current.map(post => post.id === id ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) } : post))
  }

  function submitPost(event) {
    event.preventDefault()
    if (!compose.trim()) return
    setPosts(current => [{ id: Date.now(), name: user?.name || 'You', handle: user?.handle || '@you', time: 'just now', avatar: 'photo-1534528741775-53994a69daeb', text: compose.trim(), image: null, location: 'Your space', likes: 0, replies: 0, tag: 'NEW POST', liked: false }, ...current])
    setCompose(''); setShowComposer(false)
    toast.success('Added to your local preview')
  }

  function logout() { setAccessToken(null); sessionStorage.removeItem('ta-user'); setUser(null); toast('Signed out') }

  return (
    <div className="app-shell">
      <ToastViewport />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="The Abstraction home"><span className="brand-mark"><Layers3 size={17} /></span><span>the<span className="brand-light">abstraction</span></span><span className="brand-period">.</span></a>
        <div className="top-search"><Search size={16} /><input aria-label="Search posts" placeholder="Search people, ideas, places..." value={query} onChange={e => setQuery(e.target.value)} /><kbd>⌘ K</kbd></div>
        <div className="top-actions"><button className="icon-button notification" aria-label="Notifications" onClick={() => toast('You’re all caught up')}><Bell size={18} /><i /></button><span className="top-divider" /><button className="avatar-button" aria-label={user ? 'Account menu' : 'Sign in'} onClick={() => user ? logout() : setAuthOpen(true)}>{user?.name?.[0] || <img src={img('photo-1534528741775-53994a69daeb', 100)} alt="" />}</button></div>
      </header>
      <div className="workspace">
        <aside className="left-rail">
          <div className="rail-label">YOUR SPACE</div>
          <nav className="main-nav" aria-label="Main navigation">
            {[[Compass, 'For you'], [Flame, 'Explore'], [MessageCircle, 'Messages'], [Bookmark, 'Bookmarks'], [UserRound, 'My profile']].map(([Icon, label]) => <button key={label} className={`nav-item ${activeNav === label ? 'selected' : ''}`} onClick={() => { setActiveNav(label); if (label !== 'For you') toast(`${label} is ready to connect when its API is available`) }}><Icon size={18} /><span>{label}</span>{label === 'Messages' && <b className="nav-count">2</b>}</button>)}
          </nav>
          <div className="rail-label collections-label">YOUR COLLECTIONS <button aria-label="Add collection" onClick={() => toast('Collections are coming soon')}><Plus size={15} /></button></div>
          <div className="collection-item"><span className="collection-dot violet" /> Visual inspiration <small>12</small></div><div className="collection-item"><span className="collection-dot orange" /> Places to go <small>08</small></div><div className="collection-item"><span className="collection-dot green" /> Read later <small>24</small></div>
          <div className="rail-bottom"><button className="nav-item" onClick={() => toast('Appearance settings coming soon')}><Settings2 size={18} /><span>Preferences</span></button><div className="community-card"><Sparkles size={17} /><strong>A space for your perspective.</strong><p>Follow ideas, not algorithms.</p><button onClick={() => setAuthOpen(true)}>Join the community <ArrowUpRight size={14} /></button></div><p className="rail-footer">ABOUT&nbsp;&nbsp; GUIDELINES&nbsp;&nbsp; © 2025</p></div>
        </aside>
        <main className="feed-column" id="home">
          <div className="feed-heading"><div><div className="eyebrow"><span className="live-dot" /> THE DAILY CURRENT</div><h1>Your corner<br /><em>of the internet.</em></h1><p className="heading-subtitle">A little inspiration, from people worth following.</p></div><button className="heading-art" aria-label="Decorative abstract artwork"><span className="art-ring ring-one"/><span className="art-ring ring-two"/><span className="art-core"/><span className="art-spark">✳</span></button></div>
          <section className="stories-section"><div className="section-top"><h2>Circles <span>· 24 online</span></h2><button className="text-link" onClick={() => toast('Showing everyone you follow')}>See all <ArrowUpRight size={14} /></button></div><div className="story-list"><button className="story add-story" onClick={() => setAuthOpen(true)}><span className="story-avatar add-avatar"><Plus size={18} /></span><span className="story-name">Your story</span></button>{stories.map((story, i) => <button className="story" key={story.name} onClick={() => toast(`${story.handle}’s circle`)}><span className={`story-avatar story-${i}`}><img src={img(story.image, 120)} alt="" /><i /></span><span className="story-name">{story.name}</span></button>)}</div></section>
          <section className="feed-section"><div className="section-top feed-section-top"><h2>On your wavelength <span>·</span></h2><button className="sort-button" onClick={() => toast('Showing the latest posts')}><Sparkles size={14} /> For you <ArrowDown size={13} /></button></div>
            <div className="composer-card"><button className="composer-avatar" onClick={() => setAuthOpen(true)}><img src={img('photo-1534528741775-53994a69daeb', 100)} alt="" /></button><button className="composer-prompt" onClick={() => setShowComposer(v => !v)}>What’s on your mind, {user?.name?.split(' ')[0] || 'creator'}?</button><button className="composer-image" aria-label="Add an image" onClick={() => toast('Image uploads will be available with the posts API')}><Image size={18} /></button><button className="composer-send" onClick={() => user ? setShowComposer(v => !v) : setAuthOpen(true)} aria-label="Create a post"><Plus size={18} /></button>{showComposer && <form className="composer-expanded" onSubmit={submitPost}><textarea autoFocus value={compose} onChange={e => setCompose(e.target.value)} placeholder="Share a thought, a moment, a work in progress..." /><div><span>Local preview · posts API not connected</span><button type="submit" disabled={!compose.trim()}>Share <Send size={14} /></button></div></form>}</div>
            <div className="feed-list">{filteredPosts.map((post, index) => <article className={`post-card ${index === 0 ? 'featured-post' : ''}`} key={post.id}><div className="post-top"><img className="post-avatar" src={img(post.avatar, 100)} alt="" /><div className="post-author"><strong>{post.name}<span className="verified">✦</span></strong><span>{post.handle} <i>·</i> {post.time}</span></div><button className="more-button" aria-label="More post actions" onClick={() => toast('More post actions coming soon')}><MoreHorizontal size={19} /></button></div><div className="post-copy"><span className="post-tag">{post.tag}</span><p>{post.text}</p></div>{post.image && <button className="post-image" onClick={() => toast(`Captured near ${post.location}`)}><img src={img(post.image, 1100)} alt={`Scene from ${post.location}`} loading="lazy"/><span className="image-location"><span>◎</span> {post.location}</span><span className="image-index">0{index + 1} <i>/ 03</i></span></button>}<div className="post-footer"><div className="post-actions"><button className={post.liked ? 'liked' : ''} onClick={() => toggleLike(post.id)} aria-label={post.liked ? 'Unlike post' : 'Like post'}><Heart size={17} fill={post.liked ? 'currentColor' : 'none'} /><span>{post.likes}</span></button><button onClick={() => toast('Comments will be available when the API supports them')} aria-label="View comments"><MessageCircle size={17} /><span>{post.replies}</span></button><button className="view-action" onClick={() => toast('Post opened')}><Eye size={16} /><span>{(post.likes * 8).toLocaleString()}</span></button></div><button className="save-action" aria-label="Save post" onClick={e => { e.currentTarget.classList.toggle('saved'); toast('Collection actions are a local preview') }}><Bookmark size={17} /></button></div></article>)}</div>
            {filteredPosts.length === 0 && <div className="empty-state"><Search size={20}/><strong>No matching posts</strong><span>Try another name or phrase.</span></div>}
            <div className="feed-end"><span/><p>YOU’RE ALL CAUGHT UP</p><span/></div>
          </section>
        </main>
        <aside className="right-rail"><section className="right-widget today-widget"><div className="widget-title"><span>MONDAY, MAY 19</span><button aria-label="More today" onClick={() => toast('Daily notes')}><MoreHorizontal size={17}/></button></div><div className="today-word">Make<br/><em>space.</em></div><p>For the things that make<br/>you feel most like you.</p><div className="today-bottom"><span>NOTE TO SELF&nbsp; № 048</span><span>✳</span></div></section><section className="right-widget trending-widget"><div className="widget-heading"><h3>Quietly trending</h3><ArrowUpRight size={16}/></div><p className="widget-caption">Ideas worth a closer look</p>{[['01','analog mornings','24.8k mentions'],['02','the art of noticing','18.2k mentions'],['03','slow living club','12.6k mentions']].map(([n, topic, count]) => <button className="trend-row" key={n} onClick={() => setQuery(topic.split(' ')[0])}><span className="trend-num">{n}</span><span><strong>#{topic.replaceAll(' ', '')}</strong><small>{count}</small></span><ArrowUpRight size={14}/></button>)}<button className="widget-link" onClick={() => {setActiveNav('Explore');toast('Explore API is not available yet')}}>Explore all topics <ArrowUpRight size={14}/></button></section><section className="right-widget people-widget"><div className="widget-heading"><h3>People to know</h3><Users size={16}/></div><p className="widget-caption">A few kindred spirits</p>{stories.slice(0,3).map((person, i) => <div className="suggested-person" key={person.name}><img src={img(person.image, 100)} alt=""/><span><strong>{['Yuna Sato','Eli Carter','Amara Lin'][i]}</strong><small>{['Artist · Tokyo','Photographer · Portland','Designer · Taipei'][i]}</small></span><button aria-label={`Follow ${person.name}`} onClick={() => user ? toast('Follow API is not available yet') : setAuthOpen(true)}><Plus size={16}/></button></div>)}<button className="widget-link" onClick={() => toast('Suggestions API is not available yet')}>Meet more people <ArrowUpRight size={14}/></button></section><div className="right-footer">Privacy&nbsp;&nbsp; Terms&nbsp;&nbsp; Help<br/>A little less noise. A little more meaning.</div></aside>
      </div>
      {authOpen && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setAuthOpen(false) }}><section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button className="modal-close" aria-label="Close" onClick={() => setAuthOpen(false)}><X size={19}/></button><span className="modal-mark"><Layers3 size={20}/></span><span className="eyebrow">A SPACE OF YOUR OWN</span><h2 id="auth-title">{authMode === 'login' ? 'Welcome back.' : 'Find your people.'}</h2><p>{authMode === 'login' ? 'Sign in and pick up where you left off.' : 'Create an account to join the conversation.'}</p><AuthForm mode={authMode} onMode={setAuthMode} onSuccess={result => { setAccessToken(result.token); sessionStorage.setItem('ta-user', JSON.stringify({name:result.name,handle:`@${result.name}`}));setUser({name:result.name,handle:`@${result.name}`});setAuthOpen(false);toast.success(authMode === 'login' ? 'Welcome back' : 'Your account is ready') }} /></section></div>}
    </div>
  )
}

function ToastViewport() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const receive = event => { const id = Date.now(); setItems(current => [...current, { id, ...event.detail }]); window.setTimeout(() => setItems(current => current.filter(item => item.id !== id)), 3200) }
    window.addEventListener('ta-toast', receive)
    return () => window.removeEventListener('ta-toast', receive)
  }, [])
  return <div className="toast-viewport" aria-live="polite">{items.map(item => <div key={item.id} className="toast-item">{item.success && <Check size={16}/>}<span>{item.message}</span></div>)}</div>
}

function AuthForm({ mode, onMode, onSuccess }) {
  const [form, setForm] = useState({ userName: '', fullName: '', email: '', password: '', confirmationPassword: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const change = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }))
  async function submit(e) {
    e.preventDefault(); setError('')
    if (mode === 'register' && form.password !== form.confirmationPassword) { setError('Your passwords do not match.'); return }
    setBusy(true)
    try { const result = mode === 'login' ? await authApi.login({ userName: form.userName, password: form.password }) : await authApi.register({ fullName: form.fullName, userName: form.userName, email: form.email, password: form.password, confirmationPassword: form.confirmationPassword, roles: [] }); onSuccess(result) }
    catch (err) { setError(err.response?.data?.title || err.response?.data?.detail || err.response?.data?.message || err.message || 'Unable to connect to the API. Check its address and try again.') }
    finally { setBusy(false) }
  }
  return <form className="auth-form" onSubmit={submit}>{mode === 'register' && <label>Full name<input name="fullName" autoComplete="name" required value={form.fullName} onChange={change} placeholder="How should we call you?"/></label>}<label>Username<input name="userName" autoComplete="username" required value={form.userName} onChange={change} placeholder="Your username"/></label>{mode === 'register' && <label>Email address<input type="email" name="email" autoComplete="email" required value={form.email} onChange={change} placeholder="you@example.com"/></label>}<label>Password<input type="password" name="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required value={form.password} onChange={change} placeholder="At least 8 characters"/></label>{mode === 'register' && <label>Confirm password<input type="password" name="confirmationPassword" autoComplete="new-password" required value={form.confirmationPassword} onChange={change} placeholder="Enter it once more"/></label>}{error && <div className="form-error">{error}</div>}<button className="auth-submit" type="submit" disabled={busy}>{busy ? 'Connecting…' : mode === 'login' ? 'Sign in' : 'Create account'} {busy ? <span className="spinner"/> : <LogIn size={16}/>}</button><div className="auth-switch">{mode === 'login' ? 'New to The Abstraction?' : 'Already have an account?'} <button type="button" onClick={() => {onMode(mode === 'login' ? 'register' : 'login')}}>{mode === 'login' ? 'Create an account' : 'Sign in'}</button></div><div className="auth-note"><Check size={14}/> Authentication connects to your configured TheAbstraction API.</div></form>
}

export default App
