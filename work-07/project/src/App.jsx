import React from 'react';
const asset = name => import.meta.env.BASE_URL + name;
const games = ["Skyrim", "Portal 2", "Stardew Valley", "Hades", "Civilization VI", "Forza Horizon"];
function FormDemo(){
 const [submitted,setSubmitted]=React.useState(false);
 return <form className="glass-form" method="post" onSubmit={e=>{e.preventDefault();setSubmitted(true)}}>
 <fieldset><legend>Данные профиля</legend>
 <label className="field" htmlFor="nickname">Имя игрока<input id="nickname" name="nickname" type="text" placeholder="Введите никнейм" required minLength={3}/></label>
 <label className="field" htmlFor="phone">Телефон<input id="phone" name="phone" type="tel" placeholder="+7 900 123 45 67" pattern="[0-9+ ]{7,20}" required/></label>
 <label className="field" htmlFor="email">Email<input id="email" name="email" type="email" placeholder="player@example.com" required/></label>
 <label className="field" htmlFor="password">Пароль<input id="password" name="password" type="password" minLength={6} placeholder="От 6 символов" required/></label>
 <label className="field" htmlFor="avatar">Аватар<input id="avatar" name="avatar" type="file" accept="image/*"/></label>
 <label className="field" htmlFor="time">Время игровой встречи<input id="time" name="time" type="datetime-local" min="2026-01-01T00:00" max="2030-12-31T23:59"/></label>
 </fieldset>
 <fieldset><legend>Игровые предпочтения</legend>
 <label><input type="radio" name="platform" value="pc" defaultChecked/> ПК </label><label><input type="radio" name="platform" value="console"/> Консоль</label>
 <label className="field" htmlFor="preferences">Жанры (можно выбрать несколько)<select name="genres" id="preferences" multiple required size={4} defaultValue={['rpg']}><option value="rpg">RPG</option><option value="action">Экшен</option><option value="strategy">Стратегии</option><option value="sim">Симуляторы</option></select></label>
 <label className="field" htmlFor="about">О себе<textarea id="about" name="about" cols={30} rows={3} minLength={3} maxLength={200} required placeholder="Расскажите о любимых играх"/></label>
 <label><input type="checkbox" name="agree" required defaultChecked/> Согласен с правилами учебного сайта</label>
 </fieldset><input className="form-btn" type="submit" value="Зарегистрироваться"/> <button className="form-btn" type="reset" onClick={()=>setSubmitted(false)}>Очистить</button>
 {submitted&&<p role="status">Форма успешно проверена. Данные не отправляются на сервер (учебная версия).</p>}
 </form>
}
function go(id){document.getElementById(id)?.scrollIntoView({behavior:'smooth'});}
function Notifications(){const [open,setOpen]=React.useState(false);return <div className={'notify '+(open?'open':'')}><button onClick={()=>setOpen(!open)} aria-expanded={open}>Уведомления (3)</button><ul className="notify-list"><li>Новые рекомендации</li><li>Обновление каталога</li><li>Новая подборка игр</li></ul></div>}

export default function App(){return <>
<header><a className="brand" href="#top"><img src={asset('icon.svg')} width="32" height="32" alt="Логотип"/> GameGuide</a><input className="burger-toggle" id="burger" type="checkbox"/><label htmlFor="burger" className="burger" aria-label="Меню"><span/></label><nav aria-label="Основное меню"><ul><li><a href="#top">Главная</a></li><li><a href="#genres">Жанры</a></li><li><a href="#gallery">Галерея</a></li><li><a href="#registration">Регистрация</a></li><li><a href="#contacts">Контакты</a></li></ul></nav></header><main className="layout"><div className="primary"><section className="hero"><span className="badge">Подбор игр</span>{/* Заголовки, текстовое форматирование и якоря */}
<h1 id="top">GameGuide — рекомендации компьютерных игр</h1>
<p><a href="#top">Начало страницы</a> · <a href="#contacts">Контакты</a></p>
<h2>О нашем сайте</h2>
<p><b>GameGuide</b> помогает найти компьютерные игры.<br/>Цель — подобрать <strong>интересную игру</strong>.</p>
<p>Выберите <i>любимый жанр</i>, укажите <em>платформу</em> и получите <u>персональные рекомендации</u>.</p>
<p>Пример системных характеристик: 2<sup>3</sup> = 8 ГБ, H<sub>2</sub>O — пример индекса.</p>
<p><abbr title="Role-Playing Game">RPG</abbr> — ролевая компьютерная игра.</p>
<blockquote>Лучшие игры — те, которые соответствуют вашим интересам.</blockquote>
<cite>GameGuide — руководство пользователя</cite>
<pre>{'Жанр:       RPG\nПлатформа:  ПК\nРежим:      Одиночный'}</pre>
<p>Каталог игр доступен на <a href="https://store.steampowered.com/">Steam</a>.</p></section><section>{/* Упорядоченный список, вложенный список и определения */}
<h2 id="genres">Популярные игровые жанры</h2>
<ol type="A" start={3}><li>RPG<ul><li>Skyrim</li><li>Hades</li></ul></li><li>Головоломки<ul><li>Portal 2</li><li>The Talos Principle</li></ul></li><li>Стратегии</li><li>Симуляторы</li></ol>
<h3>Словарь игровых терминов</h3>
<dl><dt>RPG</dt><dd>Ролевая игра.</dd><dd>Игра с развитием персонажа.</dd><dt>FPS</dt><dd>Шутер от первого лица.</dd><dd>Игра с видом от лица героя.</dd><dt>Multiplayer</dt><dd>Многопользовательский режим.</dd><dt>Open World</dt><dd>Открытый мир.</dd><dt>Quest</dt><dd>Задание в игровом мире.</dd></dl></section><section><h2>Рекомендации</h2><div className="content-row"><article><h3>Skyrim</h3><img className="float-left" src={asset('cover0.svg')} alt="Стилизованная обложка Skyrim"/><p>Ролевые приключения в открытом мире. Исследуйте локации, выполняйте задания и развивайте персонажа.</p></article><article><h3>Portal 2</h3><img className="float-right" src={asset('cover1.svg')} alt="Стилизованная обложка Portal 2"/><p>Логические задачи и необычные механики. Используйте порталы, чтобы пройти испытания.</p></article></div>{/* Изображение-ссылка и карта с тремя областями */}
<h3>Каталог игр</h3><a href="https://store.steampowered.com/"><img src={asset('cover0.svg')} alt="Каталог игр Skyrim" width="240" height="138"/></a>
<h3>Интерактивная навигация</h3>
<img src={asset('map.svg')} alt="Карта навигации" width="280" height="100" useMap="#game-map"/>
<map name="game-map"><area shape="circle" coords="48,50,42" href="#top" alt="Главная"/><area shape="rect" coords="100,12,180,88" href="#genres" alt="Жанры"/><area shape="poly" coords="232,5,277,35,261,88,203,88,188,35" href="#contacts" alt="Контакты"/></map></section><section id="registration" className="glass-area"><h2>Регистрация игрока</h2><FormDemo/></section>
<section id="media"><h2>Медиа и расположение</h2><div className="media-box"><h3>Карта: демонстрационная площадка</h3><iframe title="Карта расположения" src={asset('location.html')} height="270" loading="lazy"/><details><summary>Открыть интерактивную географическую карту</summary><iframe title="Карта OpenStreetMap" loading="lazy" height="300" src="https://www.openstreetmap.org/export/embed.html?bbox=37.59%2C55.74%2C37.65%2C55.77&amp;layer=mapnik&amp;marker=55.7558%2C37.6173"/></details><p><a href="https://www.openstreetmap.org/?mlat=55.7558&mlon=37.6173#map=15/55.7558/37.6173" target="_blank" rel="noreferrer">Открыть карту Москвы</a></p><h3>Видео о GameGuide</h3><div className="video-card"><iframe title="Видео GameGuide" src={asset('video.html')} height="235"/><p>Короткая демонстрационная видеозаставка GameGuide.</p></div></div></section><section id="gallery"><h2>Галерея игр</h2><div className="gallery">{games.map((g,i)=><figure key={g}><img src={asset('cover'+i+'.svg')} alt={g}/><figcaption>{g}</figcaption></figure>)}</div></section><section id="effects"><h2>Интерактивные элементы</h2><div className="actions"><button className="animated-btn btn-slide" onClick={()=>go('gallery')}>Галерея</button><button className="animated-btn btn-grow" onClick={()=>go('registration')}>Регистрация</button><button className="animated-btn btn-line" onClick={()=>go('genres')}>Жанры</button><button className="animated-btn btn-shine" onClick={()=>go('contacts')}>Контакты</button></div>
<Notifications/><h3>Рекомендации</h3><div className="cards">{games.slice(0,3).map((g,i)=><article className="effect-card" key={g}><img src={asset('cover'+i+'.svg')} alt={g}/><h3>{g}</h3><p>Откройте новый игровой мир.</p></article>)}</div></section><section id="glass" className="glass-area"><h2>Стеклянные карточки</h2><div className="cards">{games.slice(0,3).map((g,i)=><article className="glass-card" style={{'--speed':(2.6+i*.5)+'s'}} key={g}><h3>{g}</h3><p>Персональная рекомендация</p><span>Подробнее в галерее</span></article>)}</div></section>
<section id="filters"><h2>Фильтры изображений</h2><div className="cards">{games.slice(0,3).map((g,i)=><article className="filter-card" key={g}><img src={asset('cover'+i+'.svg')} alt={g}/><h3>{g}</h3></article>)}</div></section>
<section id="rays"><h2>Игры недели</h2><div className="cards">{games.slice(3).map(g=><article className="ray-card" key={g}><h3>{g}</h3><p>Наведите курсор, чтобы увидеть лучи по краям карточки.</p></article>)}</div></section></div><aside><h2>Совет игроку</h2><p>Выберите жанр и платформу, чтобы быстрее найти подходящую игру.</p><a href="#genres">Посмотреть жанры</a></aside></main><footer><address>{/* Контакты и возврат к заголовку */}
<h2 id="contacts">Контакты</h2><p>Телефон: <a href="tel:+12025550101">+1 202 555 0101</a></p><p>Почта: <a href="mailto:gameguide@example.com">gameguide@example.com</a></p><a href="#top">Вернуться наверх</a></address><p>Разработчик — учебный проект GameGuide.</p><div className="socials"><a className="social" href="https://vk.com/">ВКонтакте</a><a className="social" href="https://t.me/">Telegram</a><a className="social" href="https://www.youtube.com/">YouTube</a></div></footer><a className="back-top" href="#top">↑ Наверх</a>
</>}
