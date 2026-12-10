g=[('hero.jpg','엘리왁싱',0,'portrait'),('lounge.jpg','대기 공간',1,'lounge'),('room1.jpg','시술 룸',0,'room1'),('room2.jpg','시술 룸',0,'room2'),('shower.jpg','샤워실',0,'shower'),('coffee.jpg','원두커피 머신',0,'coffee'),('snack.jpg','간식',0,'snack'),('hallway.jpg','복도와 생수',0,'hall'),('drinks.jpg','음료 메뉴',0,'drinks'),('skinplaning.jpg','한국스킨플래닝협회 엘리왁싱',0,'sp'),('hygiene.jpg','위생교육 수료',0,'hyg'),('price.jpg','가격표',1,'price'),('logo.jpg','엘리왁싱 SINCE 2014',0,'logo'),('emblem.jpg','엘리왁싱 엠블럼',0,'emblem')]
gal=''.join(f'<button class="{"w" if w else ""}" data-full="images/{f}" data-c="{c}" data-key="{k}"><img src="images/{f}" alt="{c}" loading="lazy"></button>' for f,c,w,k in g)
t=open('template.html').read()
for k,f in [('{{PW}}','price_w.frag'),('{{PM}}','price_m.frag'),('{{MW}}','mem_w.frag'),('{{MM}}','mem_m.frag')]: t=t.replace(k,open(f).read())
t=t.replace('{{GALLERY}}',gal)
open('index.html','w').write(t)
