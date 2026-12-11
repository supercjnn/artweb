import React, { useState, useMemo } from 'react';
import { artworks } from '../data/artData';
import SearchBar from '../components/SearchBar';

const painting = {
  image: 'https://www.artic.edu/iiif/2/f8fd76e9-c396-5678-36ed-6a348c904d27/full/843,/0/default.jpg',
  catalog: 'https://www.artic.edu/artworks/20684/paris-street-rainy-day'
};

const lookingPrompts = [
  { title: '天气', question: '遮住画名，哪一组细节最能说明街上正在下雨？',
    answers: ['灰色天空和深色衣服', '撑开的伞和石路上的反光', '人物的帽子和手套'], correct: 1,
    observation: '沿着近处的石板路看，亮面断断续续地延伸。再抬眼看行人手里的伞：地面与人的动作共同提示了天气。' },
  { title: '空间', question: '视线从右侧近处的两人移向远处，什么变化最明显？',
    answers: ['所有人物的大小接近', '远处人物的轮廓更大', '人物变小，路沿向街口收拢'], correct: 2,
    observation: '先比较近处双人和街口行人的身高，再沿人行道边缘向远处追踪。尺度和线条给出了两个独立的纵深线索。' },
  { title: '取景', question: '画面右边缘有什么安排，让人感觉街景还在画框外继续？',
    answers: ['一个迎面而来的行人被画框截断', '一堵墙封住了道路', '所有行人都完整地出现在画内'], correct: 0,
    observation: '最右侧的人物只露出一部分。试着用手遮住这一窄条，再放开，比较街头偶遇的感觉如何变化。' }
];

function LookingLesson() {
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<(number | null)[]>(() => lookingPrompts.map(() => null));
  const [complete, setComplete] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const prompt = lookingPrompts[step];
  const choice = choices[step];
  const restart = () => {
    setStep(0);
    setChoices(lookingPrompts.map(() => null));
    setComplete(false);
  };
  return (
    <section id="looking-lab" aria-labelledby="looking-title" className="mb-10 overflow-hidden rounded-xl border border-stone-300 bg-white">
      <div className="bg-stone-800 px-5 py-5 text-white sm:px-8">
        <p className="text-sm text-stone-200">原作细读 · 芝加哥艺术博物馆藏</p>
        <h2 id="looking-title" className="mt-1 font-serif text-2xl sm:text-3xl">巴黎街道，雨天</h2>
        <p className="mt-1">古斯塔夫·卡耶博特，1877 年，布面油画</p>
      </div>
      <div className="grid items-start gap-5 p-5 sm:p-8 lg:grid-cols-2">
        <figure>
          {imageFailed ? <p>原图暂未载入，可通过下方馆藏入口查看。</p> :
            <a href={painting.image} target="_blank" rel="noreferrer" aria-label="在新窗口查看完整画作">
              <img src={painting.image} alt="巴黎街头，近处一对男女共撑一把伞，身后的行人散布在湿润的石路上。" className="h-auto w-full" onError={() => setImageFailed(true)} />
            </a>}
          <figcaption className="mt-2 text-sm text-gray-600">图像源自芝加哥艺术博物馆开放馆藏。 <a className="underline" href={painting.catalog} target="_blank" rel="noreferrer">查看馆藏原件</a></figcaption>
        </figure>
        <div>
          {complete ? <div aria-live="polite"><h3 className="font-serif text-xl">再看一次整幅画</h3>
            <p className="my-3">你已看过天气、空间与取景。试着各找一个新细节，用它解释这幅画为什么像街头偶遇的一瞬。</p>
            <button className="rounded border px-4 py-2" onClick={restart}>重新观察</button></div> :
            <><p className="text-sm text-gray-600">观察 {step + 1} / {lookingPrompts.length} · {prompt.title}</p>
              <h3 className="my-3 font-serif text-xl">{prompt.question}</h3>
              <div className="grid gap-2">{prompt.answers.map((answer, i) =>
                <button key={answer} aria-pressed={choice === i} className={`rounded border px-4 py-2 text-left ${choice === i ? 'bg-stone-800 text-white' : 'bg-white hover:bg-stone-100'}`}
                  onClick={() => setChoices(previous => previous.map((value, j) => j === step ? i : value))}>{answer}</button>)}</div>
              <div aria-live="polite">{choice !== null && <p className="mt-4 rounded bg-stone-100 p-3">{choice === prompt.correct ? '观察到了。' : '回到画面再看看。'}{prompt.observation}</p>}</div>
              <div className="mt-4 flex flex-wrap gap-3">
                {step > 0 && <button className="rounded border px-4 py-2" onClick={() => setStep(step - 1)}>上一处</button>}
                {choice === prompt.correct && <button className="rounded bg-stone-800 px-4 py-2 text-white" onClick={() => step + 1 === lookingPrompts.length ? setComplete(true) : setStep(step + 1)}>{step + 1 === lookingPrompts.length ? '完成细读' : '下一处'}</button>}
              </div></>}
        </div>
      </div>
    </section>
  );
}

const Gallery: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArtworks = useMemo(() => {
    if (!searchQuery) return artworks;
    
    return artworks.filter(artwork => 
      artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.medium.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif text-center mb-8 text-gray-800">
          作品画廊
        </h1>
        <LookingLesson />
        
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar 
            placeholder="搜索作品、艺术家或描述..."
            onSearch={setSearchQuery}
          />
        </div>

        {filteredArtworks.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0118 12H22l-3.353-3.353a1.002 1.002 0 01-.094-1.307L21 5a3 3 0 00-3-3H6a3 3 0 00-3 3v12a3 3 0 003 3h12a3 3 0 003-3v-2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">未找到相关作品</h3>
            <p className="text-gray-500">尝试使用不同的关键词搜索</p>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((artwork) => (
            <div key={artwork.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={artwork.image} 
                alt={artwork.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-serif font-semibold mb-1">{artwork.title}</h3>
                <p className="text-primary-600 font-medium text-sm mb-2">{artwork.artist}</p>
                <p className="text-gray-600 text-sm mb-2">{artwork.year} • {artwork.medium}</p>
                <p className="text-gray-700 text-sm mb-2">{artwork.description}</p>
                {artwork.dimensions && (
                  <p className="text-gray-500 text-xs">尺寸: {artwork.dimensions}</p>
                )}
                {artwork.location && (
                  <p className="text-gray-500 text-xs">收藏: {artwork.location}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


export default Gallery;