const SAKURA_DATA = [
  { "id": 1, "name": "目黒川", "location": "目黒区", "description": "約4kmにわたる桜並木。夜桜のライトアップも有名。", "type": "River", "access": "中目黒駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=目黒川+桜", "image_url": "meguro_night.png", "fee": "無料", "lighting": "あり", "crowd": "5", "opening_hours": "24時間" },
  { "id": 2, "name": "上野恩賜公園", "location": "台東区", "description": "江戸時代からの名所。約800本のソメイヨシノが咲き誇る。", "type": "Park", "access": "上野駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=上野恩賜公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "あり", "crowd": "5", "opening_hours": "5:00-23:00" },
  { "id": 3, "name": "千鳥ヶ淵緑道", "location": "千代田区", "description": "皇居のお堀沿いに広がる桜のトンネル。ボートからの眺めも絶景。", "type": "Moat", "access": "九段下駅から徒歩5分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=千鳥ヶ淵+桜", "image_url": "chidorigafuchi_boats.png", "fee": "無料", "lighting": "あり", "crowd": "5", "opening_hours": "24時間" },
  { "id": 4, "name": "新宿御苑", "location": "新宿区", "description": "広大な庭園に多様な品種の桜。長い期間お花見が楽しめる。", "type": "Garden", "access": "新宿御苑前駅から徒歩5分", "best_time": "2月中旬〜4月下旬", "map_url": "https://www.google.com/maps/search/?api=1&query=新宿御苑+桜", "image_url": "shinjuku_gyoen.png", "fee": "500円", "lighting": "なし", "crowd": "4", "opening_hours": "9:00-16:00" },
  { "id": 5, "name": "国営昭和記念公園", "location": "立川市", "description": "広大な敷地に約1,500本の桜。ゆったりとお花見ができる。", "type": "Park", "access": "立川駅から徒歩15分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=昭和記念公園+桜", "image_url": "sakura_park.png", "fee": "450円", "lighting": "なし", "crowd": "3", "opening_hours": "9:30-17:00" },
  { "id": 6, "name": "六義園", "location": "文京区", "description": "しだれ桜が有名な大名庭園。幻想的なライトアップも魅力。", "type": "Garden", "access": "駒込駅から徒歩7分", "best_time": "3月下旬", "map_url": "https://www.google.com/maps/search/?api=1&query=六義園+桜", "image_url": "sakura_shrine.png", "fee": "300円", "lighting": "あり", "crowd": "4", "opening_hours": "9:00-17:00" },
  { "id": 7, "name": "芝公園", "location": "港区", "description": "東京タワーを背景に桜を楽しめるフォトジェニックなスポット。", "type": "Park", "access": "御成門駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=芝公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "3", "opening_hours": "24時間" },
  { "id": 8, "name": "隅田公園", "location": "墨田区", "description": "隅田川の両岸に続く桜並木。スカイツリーとの共演も見事です。", "type": "River", "access": "浅草駅から徒歩5分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=隅田公園+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "あり", "crowd": "5", "opening_hours": "24時間" },
  { "id": 9, "name": "代々木公園", "location": "渋谷区", "description": "都心のオアシス。広大な芝生でピクニックしながらのお花見に最適。", "type": "Park", "access": "原宿駅から徒歩3分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=代々木公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "5", "opening_hours": "24時間" },
  { "id": 10, "name": "光が丘公園", "location": "練馬区", "description": "約1,000本の桜が咲く広大な公園。家族連れで賑わいます。", "type": "Park", "access": "光が丘駅から徒歩8分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=光が丘公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "4", "opening_hours": "24時間" },
  { "id": 11, "name": "水元公園", "location": "葛飾区", "description": "都内最大の水景公園。水辺に映る桜が美しく、散策にぴったり。", "type": "Park", "access": "金町駅からバス", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=水元公園+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "なし", "crowd": "3", "opening_hours": "24時間" },
  { "id": 12, "name": "神田明神", "location": "千代田区", "description": "商売繁盛の神様。境内の桜が歴史ある社殿を美しく彩ります。", "type": "Shrine", "access": "御茶ノ水駅から徒歩5分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=神田明神+桜", "image_url": "sakura_shrine.png", "fee": "無料", "lighting": "あり", "crowd": "3", "opening_hours": "24時間" },
  { "id": 13, "name": "目黒不動尊", "location": "目黒区", "description": "都内最古の不動霊場。境内に咲く桜が荘厳な雰囲気を醸し出します。", "type": "Temple", "access": "不動前駅から徒歩15分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=目黒不動尊+桜", "image_url": "sakura_shrine.png", "fee": "無料", "lighting": "なし", "crowd": "2", "opening_hours": "24時間" },
  { "id": 14, "name": "小石川植物園", "location": "文京区", "description": "日本最古の植物園。多様な桜の品種が観察できる穴場スポット。", "type": "Garden", "access": "白山駅から徒歩10分", "best_time": "3月中旬〜4月中旬", "map_url": "https://www.google.com/maps/search/?api=1&query=小石川植物園+桜", "image_url": "sakura_shrine.png", "fee": "500円", "lighting": "なし", "crowd": "3", "opening_hours": "9:00-16:30" },
  { "id": 15, "name": "外濠公園", "location": "千代田区", "description": "JRの線路沿いに続く桜並木。電車と桜のコラボレーションが人気です。", "type": "Moat", "access": "飯田橋駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=外濠公園+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "あり", "crowd": "4", "opening_hours": "24時間" },
  { "id": 16, "name": "東京ミッドタウン", "location": "港区", "description": "都会的で洗練された空間に咲く約100本の桜。夜のライトアップは幻想的です。", "type": "Urban", "access": "六本木駅から直結", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=東京ミッドタウン+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "あり", "crowd": "4", "opening_hours": "11:00-21:00" },
  { "id": 17, "name": "小石川後楽園", "location": "文京区", "description": "水戸徳川家ゆかりの庭園。歴史ある日本庭園と垂れ桜が調和します。", "type": "Garden", "access": "飯田橋駅から徒歩8分", "best_time": "3月中旬〜下旬", "map_url": "https://www.google.com/maps/search/?api=1&query=小石川後楽園+桜", "image_url": "sakura_shrine.png", "fee": "300円", "lighting": "なし", "crowd": "3", "opening_hours": "9:00-17:00" },
  { "id": 18, "name": "浜離宮恩賜庭園", "location": "中央区", "description": "潮入の池の周囲に桜が咲き、高層ビル群とのコントラストが見どころ。", "type": "Garden", "access": "築地市場駅から徒歩7分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=浜離宮+桜", "image_url": "sakura_shrine.png", "fee": "300円", "lighting": "なし", "crowd": "2", "opening_hours": "9:00-17:00" },
  { "id": 19, "name": "日比谷公園", "location": "千代田区", "description": "日本初の近代式洋風公園。歴史を感じさせる空間でお花見ができます。", "type": "Park", "access": "日比谷駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=日比谷公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "4", "opening_hours": "24時間" },
  { "id": 20, "name": "砧公園", "location": "世田谷区", "description": "広大な芝生に根を下ろす巨木な桜が特徴。間近に桜を感じられます。", "type": "Park", "access": "用賀駅から徒歩20分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=砧公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "4", "opening_hours": "24時間" },
  { "id": 21, "name": "洗足池公園", "location": "大田区", "description": "都内でも数少ない清水池を囲む桜並木。ボート遊びも人気です。", "type": "Park", "access": "洗足池駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=洗足池公園+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "なし", "crowd": "3", "opening_hours": "24時間" },
  { "id": 22, "name": "世田谷公園", "location": "世田谷区", "description": "ミニSLなど家族で楽しめる施設が充実。春には園内がピンクに染まります。", "type": "Park", "access": "池尻大橋駅から徒歩15分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=世田谷公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "3", "opening_hours": "24時間" },
  { "id": 23, "name": "池上本門寺", "location": "大田区", "description": "五重塔を背景に咲く桜が非常に荘厳。歴史の重みを感じるお花見ができます。", "type": "Temple", "access": "池上駅から徒歩10分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=池上本門寺+桜", "image_url": "sakura_shrine.png", "fee": "無料", "lighting": "あり", "crowd": "3", "opening_hours": "24時間" },
  { "id": 24, "name": "多摩川台公園", "location": "大田区", "description": "多摩川を見下ろす高台にある公園。古墳群と共存する桜が神秘的です。", "type": "Park", "access": "多摩川駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=多摩川台公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "2", "opening_hours": "24時間" },
  { "id": 25, "name": "羽根木公園", "location": "世田谷区", "description": "梅で有名ですが桜も見応えあり。高台から見下ろす桜が美しいです。", "type": "Park", "access": "梅ヶ丘駅から徒歩3分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=羽根木公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "3", "opening_hours": "24時間" },
  { "id": 26, "name": "駒沢オリンピック公園", "location": "世田谷区", "description": "散歩道沿いに植えられた桜。ジョギングしながらお花見を楽しめます。", "type": "Park", "access": "駒沢大学駅から徒歩15分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=駒沢公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "4", "opening_hours": "24時間" },
  { "id": 27, "name": "等々力渓谷", "location": "世田谷区", "description": "都内唯一の渓谷。川沿いに咲く桜が秘境のような雰囲気を醸し出します。", "type": "River", "access": "等々力駅から徒歩3分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=等々力渓谷+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "なし", "crowd": "2", "opening_hours": "24時間" },
  { "id": 28, "name": "目黒通り", "location": "目黒区", "description": "家具店が並ぶ通り沿いにある桜並木。インテリアショップ巡りと共に。", "type": "Street", "access": "目黒駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=目黒通り+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "なし", "crowd": "2", "opening_hours": "24時間" },
  { "id": 29, "name": "林試の森公園", "location": "目黒区・品川区", "description": "かつての林業試験場。珍しい樹木と共に多様な桜を楽しめます。", "type": "Park", "access": "武蔵小山駅から徒歩10分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=林試の森公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "2", "opening_hours": "24時間" },
  { "id": 30, "name": "戸越公園", "location": "品川区", "description": "大名庭園の跡地。池の周りに咲く桜が上品な雰囲気です。", "type": "Park", "access": "戸越公園駅から徒歩7分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=戸越公園+桜", "image_url": "sakura_shrine.png", "fee": "無料", "lighting": "なし", "crowd": "2", "opening_hours": "24時間" },
  { "id": 31, "name": "潮風公園", "location": "品川区", "description": "海風を感じながら桜を楽しめる開放的なスポットです。", "type": "Park", "access": "台場駅から徒歩5分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=潮風公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "なし", "crowd": "3", "opening_hours": "24時間" },
  { "id": 32, "name": "芝離宮恩賜庭園", "location": "港区", "description": "浜離宮と並ぶ名園。ビルの合間に咲く桜が都会の春を告げます。", "type": "Garden", "access": "浜松町駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=芝離宮+桜", "image_url": "sakura_shrine.png", "fee": "150円", "lighting": "なし", "crowd": "2", "opening_hours": "9:00-17:00" },
  { "id": 33, "name": "旧岩崎邸庭園", "location": "台東区", "description": "豪華な洋館と和風庭園。和洋折衷の空間に桜が映えます。", "type": "Garden", "access": "湯島駅から徒歩3分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=旧岩崎邸庭園+桜", "image_url": "sakura_shrine.png", "fee": "400円", "lighting": "なし", "crowd": "2", "opening_hours": "9:00-17:00" },
  { "id": 34, "name": "谷中霊園", "location": "台東区", "description": "中央を貫く「さくら通り」。荘厳な雰囲気の中、圧巻の桜が見られます。", "type": "Street", "access": "日暮里駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=谷中霊園+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "なし", "crowd": "4", "opening_hours": "24時間" },
  { "id": 35, "name": "播磨坂さくら並木", "location": "文京区", "description": "道幅が広く、ゆったりお花見できる緑道。地元の人気スポットです。", "type": "Street", "access": "茗荷谷駅から徒歩7分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=播磨坂+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "あり", "crowd": "4", "opening_hours": "24時間" },
  { "id": 36, "name": "肥後細川庭園", "location": "文京区", "description": "目白台の崖線を利用した池泉回遊式庭園。地形と桜が美しいです。", "type": "Garden", "access": "早稲田駅から徒歩5分", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=肥後細川庭園+桜", "image_url": "sakura_shrine.png", "fee": "無料", "lighting": "なし", "crowd": "2", "opening_hours": "9:00-17:00" },
  { "id": 37, "name": "椿山荘 庭園", "location": "文京区", "description": "雲海と桜の幻想的な風景。都心とは思えない深山幽谷の趣です。", "type": "Garden", "access": "江戸川橋駅から徒歩10分", "best_time": "3月中旬〜4月中旬", "map_url": "https://www.google.com/maps/search/?api=1&query=椿山荘+桜", "image_url": "sakura_shrine.png", "fee": "無料(施設利用)", "lighting": "あり", "crowd": "3", "opening_hours": "6:00-23:00" },
  { "id": 38, "name": "神田川沿い", "location": "文京区・新宿区", "description": "川の両岸からせり出す桜。夜桜のライトアップも非常に人気です。", "type": "River", "access": "江戸川橋駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=神田川+桜", "image_url": "sakura_river.png", "fee": "無料", "lighting": "あり", "crowd": "4", "opening_hours": "24時間" },
  { "id": 100, "name": "舎人公園 (足立区)", "location": "足立区", "description": "広大な芝生広場と多くの桜。家族連れで一日中楽しめます。", "type": "Park", "access": "舎人公園駅から徒歩すぐ", "best_time": "3月下旬〜4月上旬", "map_url": "https://www.google.com/maps/search/?api=1&query=舎人公園+桜", "image_url": "sakura_park.png", "fee": "無料", "lighting": "あり", "crowd": "4", "opening_hours": "24時間" }
];

function init() {
    renderSpots(SAKURA_DATA);
    setupSearch();
}

function renderSpots(data) {
    const grid = document.getElementById('results-section');
    const template = document.getElementById('card-template');
    
    // Clear existing
    grid.innerHTML = '';
    
    data.forEach((spot, index) => {
        const clone = template.content.cloneNode(true);
        
        // Populate clone
        clone.querySelector('.spot-name').textContent = spot.name;
        clone.querySelector('.location-text').textContent = spot.location;
        clone.querySelector('.spot-description').textContent = spot.description;
        clone.querySelector('.access-text').textContent = spot.access;
        clone.querySelector('.best-time-text').textContent = spot.best_time;
        clone.querySelector('.spot-type').textContent = spot.type;
        
        // New fields
        clone.querySelector('.hours-text').textContent = spot.opening_hours || '24時間';
        clone.querySelector('.fee-text').textContent = spot.fee || '無料';
        clone.querySelector('.lighting-text').textContent = (spot.lighting === 'あり' ? 'ライトアップあり' : 'ライトアップなし');
        clone.querySelector('.crowd-text').textContent = `混雑度: ${spot.crowd || '3'}/5`;
        
        const mapLink = clone.querySelector('.map-link');
        mapLink.href = spot.map_url;
        mapLink.target = "_blank";
        
        // Safe image rendering
        const img = clone.querySelector('.spot-image');
        img.src = spot.image_url || 'sakura_park.png';
        
        const card = clone.querySelector('.spot-card');
        card.style.animationDelay = `${index * 0.05}s`;
        card.classList.add('fade-in-up');
        
        grid.appendChild(clone);
    });
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = SAKURA_DATA.filter(spot => 
            spot.name.toLowerCase().includes(query) ||
            spot.location.toLowerCase().includes(query) ||
            spot.type.toLowerCase().includes(query) ||
            spot.description.toLowerCase().includes(query)
        );
        renderSpots(filtered);
    });
}

// Add animation class to handle delayed entrance
const style = document.createElement('style');
style.textContent = `
    .fade-in-up {
        animation: fadeInUp 0.8s cubic-bezier(0.165, 0.84, 0.44, 1) both;
    }
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

init();
