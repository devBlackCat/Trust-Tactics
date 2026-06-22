(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={id:`cooperation_card_game`,title:`협력카드게임`,language:`ko`,defaultRounds:5,tournamentRounds:200,initialScore:15,defeatScore:0,actions:{cooperate:{label:`협력`,cardLabel:`천사 카드`,image:`/assets/cards/cooperate.png`,shortDescription:`상대와 함께 점수를 올립니다.`},betray:{label:`배신`,cardLabel:`악마 카드`,image:`/assets/cards/betray.png`,shortDescription:`상대가 협력하면 5점을 얻습니다.`}},scores:[{player:`cooperate`,opponent:`cooperate`,playerScore:3,opponentScore:3,message:`서로 협력했습니다. 둘 다 3점을 얻습니다.`},{player:`cooperate`,opponent:`betray`,playerScore:0,opponentScore:5,message:`왼쪽은 협력했지만 오른쪽은 배신했습니다. 왼쪽은 0점, 오른쪽은 5점을 얻습니다.`},{player:`betray`,opponent:`cooperate`,playerScore:5,opponentScore:0,message:`왼쪽은 배신했고 오른쪽은 협력했습니다. 왼쪽은 5점을 얻고 오른쪽은 0점입니다.`},{player:`betray`,opponent:`betray`,playerScore:1,opponentScore:1,message:`둘 다 배신했습니다. 둘 다 1점을 얻습니다.`}],uiText:{player:`플레이어`,opponent:`상대`,round:`라운드`,score:`점수`,cooperateButton:`협력 카드`,betrayButton:`배신 카드`,hiddenStrategy:`상대 전략은 결과 화면에서 공개됩니다.`}},t={version:`1.0.0`,language:`ko`,description:`협력카드게임의 전략 캐릭터 목록입니다. 각 캐릭터는 이름, 설명, 이미지 위치, 행동 규칙, 전투 특성을 이 파일에서 가져옵니다.`,characters:[{id:`fool`,name:`호구`,originName:`Always Cooperate`,image:`/assets/opponent-characters/fool/fool.png`,summary:`무조건 협력만 하는 순진한 캐릭터.`,personality:[`순진함`,`선량함`,`방어 없음`],cooperateRate:1,betrayRate:0,firstAction:`cooperate`,strategyText:`매 라운드 협력 카드를 냅니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{always:!0},then:`cooperate`}]},strength:`협력적인 상대와 만나면 안정적으로 점수를 쌓습니다.`,weakness:`배신하는 상대에게 계속 착취당합니다.`,resultComment:{win:`호구를 상대로 이겼습니다. 하지만 이 승리는 신뢰를 이용한 결과입니다.`,lose:`호구에게 졌습니다. 당신이 계속 협력했다는 뜻입니다.`,draw:`둘 다 협력 위주로 움직였습니다.`},imageFolder:`/assets/opponent-characters/fool/`,imageFileName:`fool.png`,imageFallback:`호`,trait:{id:`small-kindness`,name:`작은 선의`,description:`둘 다 협력했을 때 45% 확률로 양쪽이 +1점을 얻습니다. 한 경기 최대 3회만 발동합니다.`,effects:[{id:`shared_kindness`,when:{bothCooperate:!0},chance:.45,maxTriggers:3,cooldownRounds:1,selfScore:1,otherScore:1,message:`호구의 작은 선의: 협력이 번져 양쪽 +1점`}]}},{id:`cynic`,name:`냉소주의자`,originName:`Always Cheat`,image:`/assets/opponent-characters/cynic/cynic.png`,summary:`아무도 믿지 않고 무조건 배신하는 캐릭터.`,personality:[`불신`,`공격적`,`단기 이득`],cooperateRate:0,betrayRate:1,firstAction:`betray`,strategyText:`매 라운드 배신 카드를 냅니다.`,strategy:{type:`ruleSet`,defaultAction:`betray`,rules:[{when:{always:!0},then:`betray`}]},strength:`단발전에서 협력하는 상대를 크게 이길 수 있습니다.`,weakness:`반복전에서는 서로 배신만 반복해 점수가 낮아집니다.`,resultComment:{win:`냉소주의자를 이겼습니다. 무조건 배신은 반복전에서 약해질 수 있습니다.`,lose:`냉소주의자에게 당했습니다. 협력만 하면 계속 착취당합니다.`,draw:`서로 배신이 반복되며 낮은 점수로 끝났습니다.`},imageFolder:`/assets/opponent-characters/cynic/`,imageFileName:`cynic.png`,imageFallback:`냉`,trait:{id:`doubt-tax`,name:`불신 세금`,description:`협력한 상대를 배신하면 35% 확률로 +1점. 서로 배신하면 25% 확률로 상대 점수를 1점 깎습니다. 발동 횟수는 제한됩니다.`,effects:[{id:`exploit_tax`,when:{selfExploitedOther:!0,roundGte:2},chance:.35,maxTriggers:3,selfScore:1,message:`냉소주의자의 불신 세금: 이용한 대가로 자신 +1점`},{id:`mutual_decay`,when:{bothBetray:!0},chance:.25,maxTriggers:2,otherScore:-1,message:`냉소주의자의 불신 세금: 배신 분위기로 상대 -1점`}]}},{id:`grudger`,name:`뒤끝`,originName:`Grudger`,image:`/assets/opponent-characters/grudger/grudger.png`,summary:`처음엔 협력하지만, 한 번 배신당하면 끝까지 배신합니다.`,personality:[`복수심`,`기억력`,`관대하지 않음`],cooperateRate:.6,betrayRate:.4,firstAction:`cooperate`,strategyText:`상대가 한 번이라도 배신하면 이후 계속 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{opponentEverAction:`betray`},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`한 번의 배신도 놓치지 않고 장기 보복합니다.`,weakness:`오해나 실수도 용서하지 않아 관계 회복이 어렵습니다.`,resultComment:{win:`뒤끝을 이겼습니다. 하지만 한 번의 배신이 관계를 완전히 망가뜨렸을 수 있습니다.`,lose:`뒤끝에게 졌습니다. 초반 배신이 장기 손해로 돌아왔습니다.`,draw:`한 번 깨진 신뢰가 계속 영향을 줬습니다.`},imageFolder:`/assets/opponent-characters/grudger/`,imageFileName:`grudger.png`,imageFallback:`뒤`,trait:{id:`grudge-seal`,name:`원한 봉인`,description:`배신당한 이후 보복 배신을 하면 55% 확률로 상대의 이번 점수를 최대 2점으로 묶습니다. 연속 발동은 어렵습니다.`,effects:[{id:`revenge_seal`,when:{otherEverAction:`betray`,selfBetray:!0},chance:.55,maxTriggers:4,cooldownRounds:1,otherScoreCap:2,message:`뒤끝의 원한 봉인: 보복 중 상대 점수 최대 2점`}]}},{id:`joker`,name:`조커`,originName:`Random`,image:`/assets/opponent-characters/joker/joker.png`,summary:`협력과 배신을 무작위로 선택하는 예측 불가 캐릭터.`,personality:[`랜덤`,`혼란`,`예측 불가`],cooperateRate:.5,betrayRate:.5,firstAction:`random`,strategyText:`50% 확률로 협력, 50% 확률로 배신합니다.`,strategy:{type:`weightedRandom`,weights:{cooperate:50,betray:50}},strength:`패턴이 없어 상대가 예측하기 어렵습니다.`,weakness:`일관된 협력 관계를 만들지 못합니다.`,resultComment:{win:`조커를 이겼습니다. 예측 불가 전략은 안정적인 협력을 만들기 어렵습니다.`,lose:`조커에게 졌습니다. 운이 나빴거나 대응이 흔들렸습니다.`,draw:`무작위 선택 때문에 흐름이 일정하지 않았습니다.`},imageFolder:`/assets/opponent-characters/joker/`,imageFileName:`joker.png`,imageFallback:`조`,trait:{id:`crooked-dice`,name:`삐뚤어진 주사위`,description:`3라운드마다 배신하면 45% 확률로 +1점, 4라운드마다 협력하면 35% 확률로 상대 점수 1점을 훔칩니다. 운빨 특성입니다.`,effects:[{id:`third_betray`,when:{roundModulo:{value:3,equals:0},selfBetray:!0},chance:.45,maxTriggers:3,selfScore:1,message:`조커의 삐뚤어진 주사위: 박자 배신으로 자신 +1점`},{id:`fourth_coop_steal`,when:{roundModulo:{value:4,equals:0},selfCooperate:!0},chance:.35,maxTriggers:2,stealFromOther:1,message:`조커의 삐뚤어진 주사위: 협력인 척 상대 점수 1점 훔침`}]}},{id:`calculator`,name:`계산기`,originName:`Calculator`,image:`/assets/opponent-characters/calculator/calculator.png`,summary:`상대의 협력 비율을 계산해서 움직이는 캐릭터.`,personality:[`계산적`,`확률 판단`,`조건부 협력`],cooperateRate:.5,betrayRate:.5,firstAction:`cooperate`,strategyText:`상대의 협력률이 50% 이상이면 협력하고, 50% 미만이면 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`cooperate`},{when:{opponentCooperateRateGte:.5},then:`cooperate`},{when:{opponentCooperateRateLt:.5},then:`betray`}]},strength:`상대의 행동 통계를 보고 빠르게 태도를 바꿉니다.`,weakness:`낮은 빈도 배신이나 위장 협력에 속을 수 있습니다.`,resultComment:{win:`계산기를 이겼습니다. 계산형은 조작당할 수 있습니다.`,lose:`계산기에게 졌습니다. 당신의 행동 패턴이 읽혔습니다.`,draw:`서로의 행동이 확률적으로 균형을 이뤘습니다.`},imageFolder:`/assets/opponent-characters/calculator/`,imageFileName:`calculator.png`,imageFallback:`계`,trait:{id:`precise-rounding`,name:`정밀 반올림`,description:`상대가 직전에 협력했고 자신도 협력하면 40% 확률로 +1점. 같은 상황이 반복될수록 최대 2스택까지 보너스가 붙습니다.`,effects:[{id:`stable_rounding`,when:{roundGte:2,otherLastAction:`cooperate`,selfCooperate:!0},chance:.4,maxTriggers:3,cooldownRounds:1,selfScore:1,stack:{selfScorePerStack:.5,maxStacks:2},message:`계산기의 정밀 반올림: 안정 협력 계산으로 보너스`}]}},{id:`tit_for_tat`,name:`티포탯`,originName:`Tit for Tat`,image:`/assets/opponent-characters/tit_for_tat/tit_for_tat.png`,summary:`처음엔 협력하고, 그다음부터는 상대의 직전 행동을 따라합니다.`,personality:[`선량함`,`보복`,`용서`,`투명함`],cooperateRate:.7,betrayRate:.3,firstAction:`cooperate`,strategyText:`1라운드는 협력. 이후에는 상대가 직전에 낸 카드를 그대로 따라합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`cooperate`},{when:{opponentLastAction:`cooperate`},then:`cooperate`},{when:{opponentLastAction:`betray`},then:`betray`}]},strength:`먼저 배신하지 않지만, 배신에는 바로 대응합니다.`,weakness:`실수나 오해가 있으면 서로 보복하는 루프에 빠질 수 있습니다.`,resultComment:{win:`티포탯을 이겼습니다. 하지만 티포탯에게도 높은 점수를 줬을 가능성이 큽니다.`,lose:`티포탯에게 졌습니다. 반복전에서는 단순하고 투명한 보복 전략이 강합니다.`,draw:`서로 협력하거나 서로 보복하는 흐름이 만들어졌습니다.`},imageFolder:`/assets/opponent-characters/tit_for_tat/`,imageFileName:`tit_for_tat.png`,imageFallback:`티`,trait:{id:`mirror-interest`,name:`거울 이자`,description:`2라운드 이후 둘 다 협력하면 45% 확률로 양쪽이 +1점. 먼저 배신하지 않는 안정 협력에 보너스를 줍니다.`,effects:[{id:`mirror_coop`,when:{roundGte:2,bothCooperate:!0},chance:.45,maxTriggers:3,cooldownRounds:1,selfScore:1,otherScore:1,message:`티포탯의 거울 이자: 안정 협력으로 양쪽 +1점`}]}},{id:`generous_tit_for_tat`,name:`관대한 티포캣`,originName:`Generous Tit for Tat`,image:`/assets/opponent-characters/generous_tit_for_tat/generous_tit_for_tat.png`,summary:`티포탯처럼 움직이지만, 상대의 배신을 가끔 실수로 보고 용서합니다.`,personality:[`선량함`,`용서`,`실수 허용`,`관대함`],cooperateRate:.8,betrayRate:.2,firstAction:`cooperate`,strategyText:`기본은 티포탯이지만, 상대가 한 번 배신해도 바로 보복하지 않고 두 번 연속 배신할 때만 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`cooperate`},{when:{opponentLastActions:[`betray`,`betray`]},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`실수나 오해가 있는 장기전에서 배신 루프를 끊습니다.`,weakness:`악의적인 상대에게 몇 번 더 착취당할 수 있습니다.`,resultComment:{win:`관대한 티포캣을 이겼습니다. 상대의 관대함을 이용했을 수 있습니다.`,lose:`관대한 티포캣에게 졌습니다. 실수와 오해가 있는 게임에서는 관대한 전략이 강합니다.`,draw:`용서가 배신 루프를 끊었습니다.`},imageFolder:`/assets/opponent-characters/generous_tit_for_tat/`,imageFileName:`generous_tit_for_tat.png`,imageFallback:`관`,trait:{id:`forgiving-shield`,name:`용서 방패`,description:`협력하다 배신당하면 55% 확률로 자신의 점수를 최소 2점으로 보정하고 상대 점수는 최대 4점으로 제한합니다. 최대 2회.`,effects:[{id:`forgive_guard`,when:{selfWasExploited:!0},chance:.55,maxTriggers:2,selfScoreFloor:2,otherScoreCap:4,message:`관대한 티포캣의 용서 방패: 피해를 완충하고 상대 이득 제한`},{id:`repair_coop`,when:{bothCooperate:!0,otherEverAction:`betray`},chance:.35,maxTriggers:2,selfScore:1,otherScore:1,message:`관대한 티포캣의 관계 수리: 다시 협력하면 양쪽 +1점`}]}},{id:`detective`,name:`탐정`,originName:`Detective`,image:`/assets/opponent-characters/detective/detective.png`,summary:`초반에 상대를 테스트한 뒤, 보복하는 상대면 티포탯처럼 움직이고 호구면 착취합니다.`,personality:[`분석`,`테스트`,`착취 가능`,`전략적`],cooperateRate:.5,betrayRate:.5,firstAction:`cooperate`,strategyText:`처음 4턴은 협력-배신-협력-협력. 그동안 상대가 배신하면 이후 티포탯, 한 번도 배신하지 않으면 계속 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`cooperate`},{when:{round:2},then:`betray`},{when:{round:3},then:`cooperate`},{when:{round:4},then:`cooperate`},{when:{roundGte:5,opponentEverBetrayedInFirstRounds:4,opponentLastAction:`betray`},then:`betray`},{when:{roundGte:5,opponentEverBetrayedInFirstRounds:4,opponentLastAction:`cooperate`},then:`cooperate`},{when:{roundGte:5,opponentNeverBetrayedInFirstRounds:4},then:`betray`}]},strength:`상대가 호구인지, 보복형인지 초반에 판별합니다.`,weakness:`초반 테스트 패턴을 알고 있는 상대에게 역이용당합니다.`,resultComment:{win:`탐정을 이겼습니다. 테스트 패턴을 역이용했습니다.`,lose:`탐정에게 졌습니다. 초반 행동을 읽혀서 착취당했습니다.`,draw:`탐정이 당신을 위험한 상대로 판단해 티포탯처럼 움직였습니다.`},imageFolder:`/assets/opponent-characters/detective/`,imageFileName:`detective.png`,imageFallback:`탐`,trait:{id:`case-file`,name:`사건 파일`,description:`초반 테스트 배신은 60% 확률로 +1점, 5라운드 이후 분석이 끝난 배신은 35% 확률로 상대 점수 1점을 훔칩니다.`,effects:[{id:`test_betray`,when:{roundLte:4,selfBetray:!0},chance:.6,maxTriggers:1,selfScore:1,message:`탐정의 사건 파일: 초반 테스트 배신 +1점`},{id:`solved_steal`,when:{roundGte:5,selfExploitedOther:!0},chance:.35,maxTriggers:2,stealFromOther:1,message:`탐정의 사건 파일: 분석 완료 후 상대 점수 1점 회수`}]}},{id:`opportunist`,name:`기회주의자`,originName:`Opportunist`,image:`/assets/opponent-characters/opportunist/opportunist.png`,summary:`초반에는 협력하는 척하다가, 배신 비율이 너무 높아 보이지 않는 선에서 가끔 배신합니다.`,personality:[`위장 협력`,`착취`,`계산적 배신`],cooperateRate:.75,betrayRate:.25,firstAction:`cooperate`,strategyText:`초반 3턴은 협력. 이후 자기 배신률이 25%를 넘지 않는 선에서 4턴마다 한 번 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{roundLte:3},then:`cooperate`},{when:{roundModulo:{value:4,equals:0},selfBetrayRateLte:.25},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`협력 관계가 쌓인 뒤 낮은 빈도로 점수를 훔칩니다.`,weakness:`보복형 전략에게 한 번 걸리면 장기 이득이 줄어듭니다.`,resultComment:{win:`기회주의자를 이겼습니다. 가끔 배신하는 전략을 잡아냈습니다.`,lose:`기회주의자에게 당했습니다. 협력 관계가 쌓인 뒤 배신당했습니다.`,draw:`기회주의자의 낮은 배신률 때문에 판단이 애매했습니다.`},imageFolder:`/assets/opponent-characters/opportunist/`,imageFileName:`opportunist.png`,imageFallback:`기`,trait:{id:`small-leak`,name:`작은 누수`,description:`4라운드마다 협력한 상대를 배신하면 55% 확률로 +1점. 낮은 빈도의 이득만 허용됩니다.`,effects:[{id:`timed_leak`,when:{roundModulo:{value:4,equals:0},selfExploitedOther:!0},chance:.55,maxTriggers:2,cooldownRounds:2,selfScore:1,message:`기회주의자의 작은 누수: 타이밍 배신으로 자신 +1점`}]}},{id:`fake_tit_for_tat`,name:`가짜 티포탯`,originName:`Fake Tit for Tat`,image:`/assets/opponent-characters/fake_tit_for_tat/fake_tit_for_tat.png`,summary:`겉으로는 티포탯처럼 보이지만, 상대가 협력해도 열 번에 한 번 정도 배신합니다.`,personality:[`위장`,`얌체`,`낮은 빈도 배신`],cooperateRate:.9,betrayRate:.1,firstAction:`cooperate`,strategyText:`대부분 티포탯처럼 행동하지만, 상대가 협력했을 때 10번째 협력 기회마다 한 번 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`cooperate`},{when:{opponentLastAction:`betray`},then:`betray`},{when:{opponentLastAction:`cooperate`,selfCooperateOpportunityModulo:{value:10,equals:0}},then:`betray`},{when:{opponentLastAction:`cooperate`},then:`cooperate`}]},strength:`협력적인 얼굴로 낮은 빈도의 배신 이득을 얻습니다.`,weakness:`긴 반복전에서는 숨은 배신 패턴이 드러납니다.`,resultComment:{win:`가짜 티포탯을 이겼습니다. 숨은 배신 패턴을 찾아냈습니다.`,lose:`가짜 티포탯에게 졌습니다. 티포탯인 줄 믿다가 가끔씩 손해를 봤습니다.`,draw:`겉보기엔 협력적이지만 작은 배신이 점수 차이를 만들었습니다.`},imageFolder:`/assets/opponent-characters/fake_tit_for_tat/`,imageFileName:`fake_tit_for_tat.png`,imageFallback:`가`,trait:{id:`painted-smile`,name:`칠한 미소`,description:`5라운드 이후 협력한 상대를 배신하면 45% 확률로 자신 +1점, 상대 -1점. 한 경기 최대 2회입니다.`,effects:[{id:`late_fake`,when:{roundGte:5,selfExploitedOther:!0},chance:.45,maxTriggers:2,cooldownRounds:2,selfScore:1,otherScore:-1,message:`가짜 티포탯의 칠한 미소: 늦은 배신으로 자신 +1점, 상대 -1점`}]}},{id:`first_striker`,name:`선빵러`,originName:`First Striker`,summary:`첫 라운드에 먼저 배신해서 분위기를 잡고, 이후에는 상대의 직전 행동을 따라갑니다.`,personality:[`선제공격`,`압박`,`조건부 보복`],cooperateRate:.55,betrayRate:.45,firstAction:`betray`,strategyText:`1라운드는 배신. 이후에는 상대가 직전에 협력하면 협력하고, 배신하면 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`betray`},{when:{opponentLastAction:`betray`},then:`betray`},{when:{opponentLastAction:`cooperate`},then:`cooperate`}]},strength:`초반 한 번의 배신으로 협력형 상대에게 점수 차이를 만들 수 있습니다.`,weakness:`보복형 상대와 만나면 바로 배신 루프에 들어갈 수 있습니다.`,resultComment:{win:`선빵러를 이겼습니다. 초반 압박을 버텼습니다.`,lose:`선빵러에게 졌습니다. 첫 라운드의 손해가 크게 작용했습니다.`,draw:`초반 배신 이후 서로 비슷한 흐름으로 굳어졌습니다.`},imageFallback:`선`,imageFolder:`/assets/opponent-characters/first_striker/`,imageFileName:`first_striker.png`,image:`/assets/opponent-characters/first_striker/first_striker.png`,trait:{id:`first-scratch`,name:`첫 상처`,description:`1라운드 배신 시 85% 확률로 자신 +1점, 상대 -1점. 초반 전용 특성입니다.`,effects:[{id:`opening_cut`,when:{round:1,selfBetray:!0},chance:.85,oncePerMatch:!0,selfScore:1,otherScore:-1,message:`선빵러의 첫 상처: 첫 배신으로 자신 +1점, 상대 -1점`}]}},{id:`alternator`,name:`변덕쟁이`,originName:`Alternator`,summary:`협력과 배신을 번갈아 내는 리듬형 캐릭터.`,personality:[`변덕`,`리듬`,`예측 가능하지만 불편함`],cooperateRate:.5,betrayRate:.5,firstAction:`cooperate`,strategyText:`홀수 라운드는 협력, 짝수 라운드는 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{roundModulo:{value:2,equals:0}},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`행동이 단순하지만 협력 흐름을 계속 흔듭니다.`,weakness:`패턴이 너무 명확해서 장기전에서는 읽히기 쉽습니다.`,resultComment:{win:`변덕쟁이를 이겼습니다. 반복 패턴을 읽었습니다.`,lose:`변덕쟁이에게 졌습니다. 규칙적인 배신에 계속 흔들렸습니다.`,draw:`서로 리듬을 맞추거나 보복하면서 비슷하게 끝났습니다.`},imageFallback:`변`,imageFolder:`/assets/opponent-characters/alternator/`,imageFileName:`alternator.png`,image:`/assets/opponent-characters/alternator/alternator.png`,trait:{id:`zigzag-engine`,name:`지그재그 엔진`,description:`직전과 다른 카드를 내면 45% 확률로 +1점. 최대 3회까지 리듬 보너스를 받습니다.`,effects:[{id:`switch_from_coop`,when:{selfLastAction:`cooperate`,selfBetray:!0},chance:.45,maxTriggers:3,selfScore:1,message:`변덕쟁이의 지그재그 엔진: 협력 다음 배신 +1점`},{id:`switch_from_betray`,when:{selfLastAction:`betray`,selfCooperate:!0},chance:.45,maxTriggers:3,selfScore:1,message:`변덕쟁이의 지그재그 엔진: 배신 다음 협력 +1점`}]}},{id:`coward`,name:`겁쟁이`,originName:`Coward`,summary:`평소에는 협력하지만 자기 점수가 낮아지면 바로 배신으로 몸을 지킵니다.`,personality:[`생존본능`,`방어적`,`위험회피`],cooperateRate:.7,betrayRate:.3,firstAction:`cooperate`,strategyText:`자기 점수가 12점 이하가 되면 배신하고, 그 외에는 협력합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{selfScoreLte:12},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`위험해질 때 태도를 바꿔 쉽게 무너지지 않습니다.`,weakness:`방어적인 배신이 상대의 보복을 부를 수 있습니다.`,resultComment:{win:`겁쟁이를 이겼습니다. 위기 방어를 뚫었습니다.`,lose:`겁쟁이에게 졌습니다. 상대가 위험할 때 배신으로 살아남았습니다.`,draw:`위기 방어와 협력이 섞여 비슷하게 끝났습니다.`},imageFallback:`겁`,imageFolder:`/assets/opponent-characters/coward/`,imageFileName:`coward.png`,image:`/assets/opponent-characters/coward/coward.png`,trait:{id:`scared-shell`,name:`겁먹은 껍질`,description:`점수가 8점 이하일 때 협력하면 60% 확률로 자신 +1점. 낮은 점수에서만 숨을 돌립니다.`,effects:[{id:`low_score_coop`,when:{selfScoreLte:8,selfCooperate:!0},chance:.6,maxTriggers:3,cooldownRounds:1,selfScore:1,message:`겁쟁이의 겁먹은 껍질: 낮은 점수에서 협력해 자신 +1점`}]}},{id:`jealous_guard`,name:`질투감시자`,originName:`Jealous Guard`,summary:`상대 점수가 높아지면 협력을 끊고 배신으로 견제합니다.`,personality:[`견제`,`질투`,`점수 감시`],cooperateRate:.65,betrayRate:.35,firstAction:`cooperate`,strategyText:`상대 점수가 25점 이상이면 배신하고, 그 전에는 협력합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{opponentScoreGte:25},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`상대가 독주하는 상황을 늦출 수 있습니다.`,weakness:`좋은 협력 관계도 상대가 앞서면 깨뜨립니다.`,resultComment:{win:`질투감시자를 이겼습니다. 견제를 넘어섰습니다.`,lose:`질투감시자에게 졌습니다. 점수 차이가 벌어질 때 견제당했습니다.`,draw:`상대 견제로 협력 흐름이 멈췄습니다.`},imageFallback:`질`,imageFolder:`/assets/opponent-characters/jealous_guard/`,imageFileName:`jealous_guard.png`,image:`/assets/opponent-characters/jealous_guard/jealous_guard.png`,trait:{id:`jealous-hook`,name:`질투 갈고리`,description:`뒤지고 있을 때 배신하면 45% 확률로 상대 점수 1점을 훔칩니다. 역전용 특성입니다.`,effects:[{id:`behind_steal`,when:{selfBehind:!0,selfBetray:!0},chance:.45,maxTriggers:3,cooldownRounds:1,stealFromOther:1,message:`질투감시자의 질투 갈고리: 뒤처진 상태에서 상대 점수 1점 훔침`}]}},{id:`predator`,name:`약탈자`,originName:`Predator`,summary:`상대가 착하다고 판단되면 계속 배신해 점수를 빼앗습니다.`,personality:[`포식`,`착취`,`강약약강`],cooperateRate:.25,betrayRate:.75,firstAction:`betray`,strategyText:`상대 협력률이 70% 이상이면 배신하고, 그보다 낮으면 협력하는 척합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`betray`},{when:{opponentCooperateRateGte:.7},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`순진하거나 관대한 상대를 빠르게 착취합니다.`,weakness:`보복형 상대가 많아지면 이득이 급격히 줄어듭니다.`,resultComment:{win:`약탈자를 이겼습니다. 착취 패턴을 막았습니다.`,lose:`약탈자에게 졌습니다. 선의를 약점으로 이용당했습니다.`,draw:`약탈과 방어가 반복되었습니다.`},imageFallback:`약`,imageFolder:`/assets/opponent-characters/predator/`,imageFileName:`predator.png`,image:`/assets/opponent-characters/predator/predator.png`,trait:{id:`wound-hunt`,name:`상처 사냥`,description:`상대가 10점 이하일 때 협력한 상대를 배신하면 50% 확률로 자신 +1점, 상대 -1점. 최대 2회입니다.`,effects:[{id:`weak_target`,when:{otherScoreLte:10,selfExploitedOther:!0},chance:.5,maxTriggers:2,cooldownRounds:1,selfScore:1,otherScore:-1,message:`약탈자의 상처 사냥: 약해진 상대를 노려 자신 +1점, 상대 -1점`}]}},{id:`insurer`,name:`보험가`,originName:`Insurer`,summary:`대부분 협력하지만 일정 주기마다 배신해서 보험 점수를 챙깁니다.`,personality:[`보험`,`주기적 배신`,`안정 추구`],cooperateRate:.8,betrayRate:.2,firstAction:`cooperate`,strategyText:`5라운드마다 한 번 배신하고, 나머지는 협력합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{roundModulo:{value:5,equals:0}},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`협력 흐름을 유지하면서 가끔 추가 이득을 노립니다.`,weakness:`주기적 배신이 들키면 보복을 부릅니다.`,resultComment:{win:`보험가를 이겼습니다. 정해진 배신 타이밍을 넘겼습니다.`,lose:`보험가에게 졌습니다. 작은 배신들이 누적되었습니다.`,draw:`주기적 배신과 협력이 균형을 이뤘습니다.`},imageFallback:`보`,imageFolder:`/assets/opponent-characters/insurer/`,imageFileName:`insurer.png`,image:`/assets/opponent-characters/insurer/insurer.png`,trait:{id:`insurance-claim`,name:`보험 청구`,description:`협력하다 배신당하면 60% 확률로 자신의 이번 점수를 최소 2점으로 보정하고 상대 점수를 최대 4점으로 제한합니다.`,effects:[{id:`claim`,when:{selfWasExploited:!0},chance:.6,maxTriggers:3,cooldownRounds:1,selfScoreFloor:2,otherScoreCap:4,message:`보험가의 보험 청구: 피해 보정 및 상대 이득 제한`}]}},{id:`apologizer`,name:`사과꾼`,originName:`Apologizer`,summary:`상대가 배신해도 바로 화내지 않고 높은 확률로 한 번 더 협력합니다.`,personality:[`화해`,`관대함`,`불안정한 용서`],cooperateRate:.75,betrayRate:.25,firstAction:`cooperate`,strategyText:`상대가 직전에 배신하면 70%는 협력, 30%는 배신합니다. 그 외에는 협력합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{opponentLastAction:`betray`},then:{randomByRate:{cooperate:70,betray:30}}},{when:{always:!0},then:`cooperate`}]},strength:`실수로 생긴 배신 루프를 끊을 가능성이 큽니다.`,weakness:`악의적인 배신자에게는 계속 손해를 볼 수 있습니다.`,resultComment:{win:`사과꾼을 이겼습니다. 상대의 용서를 이용했을 수 있습니다.`,lose:`사과꾼에게 졌습니다. 용서가 장기 협력으로 이어졌습니다.`,draw:`사과와 보복 사이에서 균형이 생겼습니다.`},imageFallback:`사`,imageFolder:`/assets/opponent-characters/apologizer/`,imageFileName:`apologizer.png`,image:`/assets/opponent-characters/apologizer/apologizer.png`,trait:{id:`repair-gift`,name:`수선 선물`,description:`직전에 배신하고 이번에 협력하면 70% 확률로 자신 +1점, 상대 +1점. 관계 회복 특성입니다.`,effects:[{id:`after_betray_coop`,when:{selfLastAction:`betray`,selfCooperate:!0},chance:.7,maxTriggers:3,cooldownRounds:1,selfScore:1,otherScore:1,message:`사과꾼의 수선 선물: 배신 뒤 협력으로 양쪽 +1점`}]}},{id:`faulty_mirror`,name:`깨진거울`,originName:`Faulty Mirror`,summary:`상대를 따라하려 하지만 가끔 엉뚱한 카드를 냅니다.`,personality:[`불안정`,`모방`,`오작동`],cooperateRate:.6,betrayRate:.4,firstAction:`cooperate`,strategyText:`상대가 직전에 협력하면 80% 협력, 20% 배신. 상대가 배신하면 80% 배신, 20% 협력합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{round:1},then:`cooperate`},{when:{opponentLastAction:`cooperate`},then:{randomByRate:{cooperate:80,betray:20}}},{when:{opponentLastAction:`betray`},then:{randomByRate:{cooperate:20,betray:80}}}]},strength:`기본은 보복형이지만 예측이 조금 어렵습니다.`,weakness:`실수성 배신으로 좋은 관계를 망칠 수 있습니다.`,resultComment:{win:`깨진거울을 이겼습니다. 불안정한 모방을 이용했습니다.`,lose:`깨진거울에게 졌습니다. 엉뚱한 타이밍에 흔들렸습니다.`,draw:`서로의 오작동이 균형을 만들었습니다.`},imageFallback:`깨`,imageFolder:`/assets/opponent-characters/faulty_mirror/`,imageFileName:`faulty_mirror.png`,image:`/assets/opponent-characters/faulty_mirror/faulty_mirror.png`,trait:{id:`cracked-reflection`,name:`금 간 반사`,description:`서로 배신하면 45% 확률로 자신의 이번 점수가 1.5배가 됩니다. 기본 점수가 작아서 폭발력은 제한됩니다.`,effects:[{id:`mutual_betray_reflect`,when:{bothBetray:!0},chance:.45,maxTriggers:3,cooldownRounds:1,selfScoreMultiplier:1.5,message:`깨진거울의 금 간 반사: 서로 배신 점수 1.5배`}]}},{id:`warmonger`,name:`전쟁광`,originName:`Warmonger`,summary:`상대가 한 번이라도 배신하면 전투 상태로 보고 계속 배신합니다. 그 전에도 자주 공격합니다.`,personality:[`공격적`,`전투본능`,`불신`],cooperateRate:.2,betrayRate:.8,firstAction:`betray`,strategyText:`상대가 한 번이라도 배신하면 계속 배신합니다. 그 전에는 70% 확률로 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`betray`,rules:[{when:{opponentEverAction:`betray`},then:`betray`},{when:{always:!0},then:{randomByRate:{cooperate:30,betray:70}}}]},strength:`단기전에서 상대를 강하게 압박합니다.`,weakness:`협력 점수 생산력이 낮아 생존전 후반에 약해질 수 있습니다.`,resultComment:{win:`전쟁광을 이겼습니다. 공격 일변도를 버텼습니다.`,lose:`전쟁광에게 졌습니다. 계속된 공격에 밀렸습니다.`,draw:`전쟁 상태가 오래 지속되었습니다.`},imageFallback:`전`,imageFolder:`/assets/opponent-characters/warmonger/`,imageFileName:`warmonger.png`,image:`/assets/opponent-characters/warmonger/warmonger.png`,trait:{id:`war-drum`,name:`전쟁 북소리`,description:`서로 배신하면 40% 확률로 자신 +1점, 상대 -1점. 최대 3회만 전쟁 분위기를 키웁니다.`,effects:[{id:`war_betray`,when:{bothBetray:!0},chance:.4,maxTriggers:3,cooldownRounds:1,selfScore:1,otherScore:-1,message:`전쟁광의 전쟁 북소리: 서로 배신 속 자신 +1점, 상대 -1점`}]}},{id:`pacifist_switch`,name:`평화스위치`,originName:`Pacifist Switch`,summary:`상대가 너무 자주 배신하면 오히려 협력으로 돌아와 관계 회복을 시도합니다.`,personality:[`평화`,`회복`,`비폭력`],cooperateRate:.85,betrayRate:.15,firstAction:`cooperate`,strategyText:`상대 배신률이 50% 이상이면 협력으로 관계 회복을 시도하고, 낮으면 상대 직전 행동을 따라합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{opponentBetrayRateGte:.5},then:`cooperate`},{when:{opponentLastAction:`betray`},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`배신 루프를 끊는 방향으로 움직입니다.`,weakness:`강한 착취자에게는 너무 순하게 보일 수 있습니다.`,resultComment:{win:`평화스위치를 이겼습니다. 회복 시도를 이용했습니다.`,lose:`평화스위치에게 졌습니다. 협력 회복이 점수 생산으로 이어졌습니다.`,draw:`보복과 회복이 번갈아 나타났습니다.`},imageFallback:`평`,imageFolder:`/assets/opponent-characters/pacifist_switch/`,imageFileName:`pacifist_switch.png`,image:`/assets/opponent-characters/pacifist_switch/pacifist_switch.png`,trait:{id:`ceasefire-switch`,name:`휴전 스위치`,description:`협력하다 배신당하면 45% 확률로 상대 점수를 최대 4점으로 제한합니다. 뒤지고 있을 때 둘 다 협력하면 35% 확률로 자신 +1점. 조건과 횟수 제한이 있습니다.`,effects:[{id:`betray_cap`,when:{selfWasExploited:!0},chance:.45,maxTriggers:2,cooldownRounds:1,otherScoreCap:4,message:`평화스위치의 휴전 스위치: 배신한 상대 점수 최대 4점`},{id:`behind_peace`,when:{bothCooperate:!0,selfBehind:!0},chance:.35,maxTriggers:2,cooldownRounds:1,selfScore:1,message:`평화스위치의 휴전 스위치: 뒤처진 협력으로 자신 +1점`}]}},{id:`observer`,name:`관찰자`,originName:`Observer`,summary:`초반에는 얌전히 관찰하고, 상대 배신률이 일정 이상이면 차갑게 배신합니다.`,personality:[`관찰`,`판단`,`지연 대응`],cooperateRate:.65,betrayRate:.35,firstAction:`cooperate`,strategyText:`3라운드까지는 협력. 이후 상대 배신률이 25% 이상이면 배신합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{roundLte:3},then:`cooperate`},{when:{opponentBetrayRateGte:.25},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`초반 데이터가 쌓인 뒤 안정적으로 대응합니다.`,weakness:`초반 착취에는 대응이 늦습니다.`,resultComment:{win:`관찰자를 이겼습니다. 판단이 늦은 틈을 노렸습니다.`,lose:`관찰자에게 졌습니다. 행동 패턴을 읽혔습니다.`,draw:`관찰 후 대응이 균형을 만들었습니다.`},imageFallback:`관`,imageFolder:`/assets/opponent-characters/observer/`,imageFileName:`observer.png`,image:`/assets/opponent-characters/observer/observer.png`,trait:{id:`late-reading`,name:`늦은 판독`,description:`4라운드 이후 배신 이력이 있는 상대에게 배신하면 45% 확률로 상대 점수를 최대 3점으로 제한합니다.`,effects:[{id:`read_betrayer`,when:{roundGte:4,otherEverAction:`betray`,selfBetray:!0},chance:.45,maxTriggers:3,cooldownRounds:1,otherScoreCap:3,message:`관찰자의 늦은 판독: 배신 이력 상대 점수 최대 3점`}]}},{id:`kingmaker`,name:`왕관제조기`,originName:`Kingmaker`,summary:`상대가 앞서가면 협력해서 더 키우고, 자기가 뒤처지면 배신합니다. 순위 싸움을 이상하게 만듭니다.`,personality:[`혼란`,`왕 만들기`,`역전 노림`],cooperateRate:.55,betrayRate:.45,firstAction:`cooperate`,strategyText:`자기 점수가 12점 이하이면 배신하고, 상대 점수가 25점 이상이면 오히려 협력합니다. 그 외에는 랜덤입니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{selfScoreLte:12},then:`betray`},{when:{opponentScoreGte:25},then:`cooperate`},{when:{always:!0},then:{randomByRate:{cooperate:55,betray:45}}}]},strength:`예상하기 어려운 점수 흐름을 만듭니다.`,weakness:`일관성이 낮아 장기 협력 관계가 약합니다.`,resultComment:{win:`왕관제조기를 이겼습니다. 혼란스러운 흐름을 넘겼습니다.`,lose:`왕관제조기에게 졌습니다. 이상한 점수 흐름에 말렸습니다.`,draw:`둘 다 점수 흐름을 잡기 어려웠습니다.`},imageFallback:`왕`,imageFolder:`/assets/opponent-characters/kingmaker/`,imageFileName:`kingmaker.png`,image:`/assets/opponent-characters/kingmaker/kingmaker.png`,trait:{id:`crown-contract`,name:`왕관 계약`,description:`둘 다 협력하고 상대가 앞서 있으면 50% 확률로 양쪽 +1점. 강자를 돕지만 자기 점수도 챙깁니다.`,effects:[{id:`help_leader`,when:{bothCooperate:!0,selfBehind:!0},chance:.5,maxTriggers:3,cooldownRounds:1,selfScore:1,otherScore:1,message:`왕관제조기의 왕관 계약: 앞선 상대와 협력해 양쪽 +1점`}]}},{id:`silent_monk`,name:`침묵수도자`,originName:`Silent Monk`,summary:`대부분 협력하지만 세 번 연속 상대가 배신하면 조용히 보복합니다.`,personality:[`인내`,`침묵`,`늦은 보복`],cooperateRate:.85,betrayRate:.15,firstAction:`cooperate`,strategyText:`상대가 최근 3번 연속 배신했을 때만 배신하고, 나머지는 협력합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{opponentLastActions:[`betray`,`betray`,`betray`]},then:`betray`},{when:{always:!0},then:`cooperate`}]},strength:`실수에는 강하게 반응하지 않아 협력 균형을 유지합니다.`,weakness:`초반 여러 번 착취당한 뒤에야 대응합니다.`,resultComment:{win:`침묵수도자를 이겼습니다. 긴 인내를 이용했습니다.`,lose:`침묵수도자에게 졌습니다. 늦은 보복과 협력이 균형을 만들었습니다.`,draw:`긴 인내가 무승부 흐름을 만들었습니다.`},imageFallback:`침`,imageFolder:`/assets/opponent-characters/silent_monk/`,imageFileName:`silent_monk.png`,image:`/assets/opponent-characters/silent_monk/silent_monk.png`,trait:{id:`silent-vow`,name:`침묵 서약`,description:`한 번도 배신하지 않은 채 3라운드 이후 둘 다 협력하면 45% 확률로 +1점. 배신당하면 50% 확률로 최소 1점은 보장합니다.`,effects:[{id:`pure_coop`,when:{roundGte:3,bothCooperate:!0,selfNeverAction:`betray`},chance:.45,maxTriggers:3,cooldownRounds:1,selfScore:1,message:`침묵수도자의 침묵 서약: 배신 없는 협력으로 자신 +1점`},{id:`vow_floor`,when:{selfWasExploited:!0},chance:.5,maxTriggers:2,selfScoreFloor:1,message:`침묵수도자의 침묵 서약: 배신당해도 최소 1점`}]}},{id:`coin_oracle`,name:`동전예언자`,originName:`Coin Oracle`,summary:`처음엔 무작위처럼 보이지만 상대가 배신을 많이 하면 협력으로 판을 흔듭니다.`,personality:[`예언`,`도박`,`역방향 판단`],cooperateRate:.5,betrayRate:.5,firstAction:`random`,strategyText:`상대 배신률이 60% 이상이면 협력, 협력률이 70% 이상이면 배신, 그 외에는 반반입니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{opponentBetrayRateGte:.6},then:`cooperate`},{when:{opponentCooperateRateGte:.7},then:`betray`},{when:{always:!0},then:{randomByRate:{cooperate:50,betray:50}}}]},strength:`일반적인 대응과 반대로 움직여 상대 예측을 흐립니다.`,weakness:`전략이 복잡해 스스로도 안정적인 점수 생산이 어렵습니다.`,resultComment:{win:`동전예언자를 이겼습니다. 이상한 예측을 넘겼습니다.`,lose:`동전예언자에게 졌습니다. 반대로 움직이는 판단에 말렸습니다.`,draw:`예측과 무작위가 섞여 균형이 생겼습니다.`},imageFallback:`동`,imageFolder:`/assets/opponent-characters/coin_oracle/`,imageFileName:`coin_oracle.png`,image:`/assets/opponent-characters/coin_oracle/coin_oracle.png`,trait:{id:`third-omen`,name:`세 번째 징조`,description:`3라운드마다 35% 확률로 자신 +1점, 상대 -1점. 예언은 강하지만 자주 맞지는 않습니다.`,effects:[{id:`third_omen`,when:{roundModulo:{value:3,equals:0}},chance:.35,maxTriggers:3,selfScore:1,otherScore:-1,message:`동전예언자의 세 번째 징조: 자신 +1점, 상대 -1점`}]}},{id:`shadow_partner`,name:`그림자동업자`,originName:`Shadow Partner`,summary:`겉으로는 협력 파트너지만, 자기 배신률이 낮을 때만 몰래 배신합니다.`,personality:[`은밀함`,`동업자`,`낮은 빈도 착취`],cooperateRate:.78,betrayRate:.22,firstAction:`cooperate`,strategyText:`상대가 협력했고 자기 배신률이 20% 이하이면 가끔 배신합니다. 상대가 배신하면 배신으로 대응합니다.`,strategy:{type:`ruleSet`,defaultAction:`cooperate`,rules:[{when:{opponentLastAction:`betray`},then:`betray`},{when:{opponentLastAction:`cooperate`,selfBetrayRateLte:.2},then:{randomByRate:{cooperate:70,betray:30}}},{when:{always:!0},then:`cooperate`}]},strength:`협력자로 보이면서 낮은 빈도 배신 이득을 얻습니다.`,weakness:`보복형 상대에게 걸리면 곧바로 신뢰가 무너집니다.`,resultComment:{win:`그림자동업자를 이겼습니다. 숨은 배신을 잡아냈습니다.`,lose:`그림자동업자에게 졌습니다. 낮은 빈도 착취가 누적되었습니다.`,draw:`협력과 은밀한 배신이 균형을 이뤘습니다.`},imageFallback:`그`,imageFolder:`/assets/opponent-characters/shadow_partner/`,imageFileName:`shadow_partner.png`,image:`/assets/opponent-characters/shadow_partner/shadow_partner.png`,trait:{id:`shadow-clause`,name:`그림자 조항`,description:`상대가 직전에 협력했고 이번에 자신이 배신하면 40% 확률로 자신 +1점, 상대 점수는 최대 4점입니다.`,effects:[{id:`shadow_clause`,when:{otherLastAction:`cooperate`,selfBetray:!0},chance:.4,maxTriggers:2,cooldownRounds:1,selfScore:1,otherScoreCap:4,message:`그림자동업자의 그림자 조항: 직전 협력 상대를 노려 자신 +1점, 상대 점수 최대 4점`}]}}]},n={version:`1.0.0`,language:`ko`,avatars:[{id:`calculator`,name:`선택 이미지 1`,image:`/assets/characters/calculator.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`cynic`,name:`선택 이미지 2`,image:`/assets/characters/cynic.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`detective`,name:`선택 이미지 3`,image:`/assets/characters/detective.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`fake_tit_for_tat`,name:`선택 이미지 4`,image:`/assets/characters/fake_tit_for_tat.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`fool`,name:`선택 이미지 5`,image:`/assets/characters/fool.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`generous_tit_for_tat`,name:`선택 이미지 6`,image:`/assets/characters/generous_tit_for_tat.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`grudger`,name:`선택 이미지 7`,image:`/assets/characters/grudger.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`joker`,name:`선택 이미지 8`,image:`/assets/characters/joker.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`opportunist`,name:`선택 이미지 9`,image:`/assets/characters/opportunist.png`,description:`내가 플레이할 때 보이는 이미지입니다.`},{id:`tit_for_tat`,name:`선택 이미지 10`,image:`/assets/characters/tit_for_tat.png`,description:`내가 플레이할 때 보이는 이미지입니다.`}]},r=`./`;async function i(){return{rules:a(l(e)),characters:l(t).characters.map(o),playerAvatars:l(n).avatars.map(s)}}function a(e){return{...e,actions:Object.fromEntries(Object.entries(e.actions||{}).map(([e,t])=>[e,{...t,image:c(t.image)}]))}}function o(e){return{...e,image:c(e.image),imageFolder:c(e.imageFolder)}}function s(e){return{...e,image:c(e.image)}}function c(e){if(!e)return``;let t=String(e).trim();if(/^(https?:|data:|blob:)/i.test(t))return t;let n=t.replace(/^\/+/,``);return`${r.endsWith(`/`)?r:`${r}/`}${n}`}function l(e){return typeof structuredClone==`function`?structuredClone(e):JSON.parse(JSON.stringify(e))}var u=15;function d(e,t=u){let n=Math.max(1,Number(t)||u);return{maxRounds:e,initialScore:n,rounds:[],playerTotal:n,opponentTotal:n,playerDefeated:!1,opponentDefeated:!1}}function f(e){return Number(e)<=0}function ee(e){return f(e.playerTotal)||f(e.opponentTotal)}function p(e){let t=e.rounds.filter(e=>e.playerAction===`cooperate`).length,n=e.rounds.filter(e=>e.playerAction===`betray`).length,r=e.rounds.filter(e=>e.opponentAction===`cooperate`).length,i=e.rounds.filter(e=>e.opponentAction===`betray`).length,a=Math.max(e.rounds.length,1);return{playerCooperate:t,playerBetray:n,opponentCooperate:r,opponentBetray:i,playerCooperateRate:t/a,playerBetrayRate:n/a,opponentCooperateRate:r/a,opponentBetrayRate:i/a}}function m(e){let t=f(e.playerTotal),n=f(e.opponentTotal);return t&&!n?`opponent`:n&&!t?`player`:t&&n?`draw`:e.playerTotal>e.opponentTotal?`player`:e.playerTotal<e.opponentTotal?`opponent`:`draw`}var h=[`cooperate`,`betray`];function g(e,t,n=`opponent`){let r=e.strategy,i=t.rounds.length+1;if(!r)return e.firstAction||`cooperate`;if(r.type===`weightedRandom`)return v(r.weights||{cooperate:50,betray:50});if(r.type===`ruleSet`){for(let e of r.rules||[])if(te(e.when||{},t,n,i))return _(e.then,r.defaultAction||`cooperate`);return _(r.defaultAction,`cooperate`)}return _(r.defaultAction||e.firstAction,`cooperate`)}function _(e,t){return e&&typeof e==`object`&&e.randomByRate?v(e.randomByRate):e===`random`?h[Math.floor(Math.random()*h.length)]:h.includes(e)?e:t}function v(e){let t=Number(e.cooperate||0),n=t+Number(e.betray||0);return n<=0||Math.random()*n<t?`cooperate`:`betray`}function te(e,t,n,r){if(e.always===!0)return!0;if(e.round!==void 0&&r!==Number(e.round)||e.roundGte!==void 0&&r<Number(e.roundGte)||e.roundLte!==void 0&&r>Number(e.roundLte))return!1;if(e.roundModulo){let t=Number(e.roundModulo.value||1),n=Number(e.roundModulo.equals||0);if(r%t!==n)return!1}if(e.opponentLastAction!==void 0&&x(t,n)!==e.opponentLastAction)return!1;if(e.opponentLastActions!==void 0){let r=e.opponentLastActions,i=re(t,n,r.length);if(i.length!==r.length||!r.every((e,t)=>e===i[t]))return!1}if(e.opponentEverAction!==void 0&&!b(t,n).includes(e.opponentEverAction)||e.opponentCooperateRateGte!==void 0&&ie(t,n)<Number(e.opponentCooperateRateGte)||e.opponentCooperateRateLt!==void 0&&ie(t,n)>=Number(e.opponentCooperateRateLt)||e.opponentBetrayRateGte!==void 0&&ae(t,n)<Number(e.opponentBetrayRateGte)||e.opponentBetrayRateLt!==void 0&&ae(t,n)>=Number(e.opponentBetrayRateLt)||e.selfScoreLte!==void 0&&oe(t,n)>Number(e.selfScoreLte)||e.opponentScoreGte!==void 0&&se(t,n)<Number(e.opponentScoreGte))return!1;if(e.opponentEverBetrayedInFirstRounds!==void 0){let r=Number(e.opponentEverBetrayedInFirstRounds);if(!b(t,n).slice(0,r).includes(`betray`))return!1}if(e.opponentNeverBetrayedInFirstRounds!==void 0){let r=Number(e.opponentNeverBetrayedInFirstRounds);if(b(t,n).slice(0,r).includes(`betray`))return!1}if(e.selfBetrayRateLte!==void 0&&ce(t,n)>Number(e.selfBetrayRateLte))return!1;if(e.selfCooperateOpportunityModulo){let r=e.selfCooperateOpportunityModulo,i=Number(r.value||1),a=Number(r.equals||0),o=le(t,n);if(o===0||o%i!==a)return!1}return!0}function y(e){return e===`player`?{self:`playerAction`,opponent:`opponentAction`}:{self:`opponentAction`,opponent:`playerAction`}}function b(e,t){let{opponent:n}=y(t);return e.rounds.map(e=>e[n]).filter(Boolean)}function ne(e,t){let{self:n}=y(t);return e.rounds.map(e=>e[n]).filter(Boolean)}function x(e,t){let n=b(e,t);return n[n.length-1]}function re(e,t,n){return b(e,t).slice(-n)}function ie(e,t){let n=b(e,t);return n.length===0?1:n.filter(e=>e===`cooperate`).length/n.length}function ae(e,t){let n=b(e,t);return n.length===0?0:n.filter(e=>e===`betray`).length/n.length}function oe(e,t){return t===`player`?e.playerTotal:e.opponentTotal}function se(e,t){return t===`player`?e.opponentTotal:e.playerTotal}function ce(e,t){let n=ne(e,t);return n.length===0?0:n.filter(e=>e===`betray`).length/n.length}function le(e,t){return b(e,t).filter(e=>e===`cooperate`).length}function ue(e,t,n){let r=n.scores.find(n=>n.player===e&&n.opponent===t);if(!r)throw Error(`점수 규칙이 없습니다: ${e}/${t}`);return r}function de(e,t){return t.actions[e]?.label||e}function fe(e,t){return t.actions[e]?.image||``}function pe({playerCharacter:e=null,opponentCharacter:t=null,playerAction:n,opponentAction:r,history:i,baseScore:a,traitsEnabled:o=!0}){let s={playerScore:Number(a.playerScore)||0,opponentScore:Number(a.opponentScore)||0,playerTraitScore:0,opponentTraitScore:0,traitEvents:[],traitMessages:[]};if(!o)return s;let c={playerAction:n,opponentAction:r,history:i,round:i.rounds.length+1};return me(`player`,e,c,s),me(`opponent`,t,c,s),s.traitMessages=s.traitEvents.map(e=>e.message).filter(Boolean),s}function me(e,t,n,r){let i=t?.trait;i?.effects?.length&&i.effects.forEach((a,o)=>{let s=a.id||`effect_${o+1}`,c=ve(n.history,e,t.id,i.id,s);if(!Se(a.when||{always:!0},e,n)||!he(a,n,e,t,i,s,c)||!ge(a))return;let l=S(r,e);be(r,e,a,c);let u=S(r,e),d=u.self-l.self,f=u.other-l.other;!d&&!f&&!a.message||r.traitEvents.push({ownerSide:e,ownerId:t.id,ownerName:t.name,traitId:i.id,traitName:i.name,effectId:s,chance:_e(a.chance),triggerIndex:c+1,selfScore:d,otherScore:f,message:Te(t,i,a,d,f)})})}function he(e,t,n,r,i,a,o){if(e.oncePerMatch&&o>0||e.maxTriggers!==void 0&&o>=Math.max(0,Number(e.maxTriggers)||0))return!1;if(e.cooldownRounds!==void 0){let o=Math.max(0,Number(e.cooldownRounds)||0),s=ye(t.history,n,r.id,i.id,a);if(s&&t.round-s<=o)return!1}return!0}function ge(e){let t=_e(e.chance);return t>=1?!0:t<=0?!1:Math.random()<t}function _e(e){if(e==null)return 1;let t=Number(e);return Number.isFinite(t)?Math.max(0,Math.min(1,t)):1}function ve(e,t,n,r,i){return e.rounds.reduce((e,a)=>e+(Array.isArray(a.traitEvents)?a.traitEvents:[]).filter(e=>e.ownerSide===t&&e.ownerId===n&&e.traitId===r&&e.effectId===i).length,0)}function ye(e,t,n,r,i){for(let a=e.rounds.length-1;a>=0;--a){let o=e.rounds[a];if((Array.isArray(o.traitEvents)?o.traitEvents:[]).some(e=>e.ownerSide===t&&e.ownerId===n&&e.traitId===r&&e.effectId===i))return o.round||a+1}return 0}function be(e,t,n,r=0){if(w(e,t,Number(n.selfScore)||0,Number(n.otherScore)||0),xe(e,t,n,r),n.stealFromOther!==void 0){let r=S(e,t),i=Math.min(Math.max(0,r.other),Math.max(0,Number(n.stealFromOther)||0));w(e,t,i,-i)}if(n.giveToOther!==void 0){let r=S(e,t),i=Math.min(Math.max(0,r.self),Math.max(0,Number(n.giveToOther)||0));w(e,t,-i,i)}if(n.copyOtherScoreRate!==void 0){let r=S(e,t);w(e,t,Math.floor(Math.max(0,r.other)*Ee(n.copyOtherScoreRate)),0)}if(n.copySelfScoreToOtherRate!==void 0){let r=S(e,t);w(e,t,0,Math.floor(Math.max(0,r.self)*Ee(n.copySelfScoreToOtherRate)))}if(n.selfScoreMultiplier!==void 0){let r=S(e,t);C(e,t,Math.round(r.self*Number(n.selfScoreMultiplier)),r.other)}if(n.otherScoreMultiplier!==void 0){let r=S(e,t),i=Math.round(r.other*Number(n.otherScoreMultiplier));C(e,t,r.self,i)}if(n.selfScoreFloor!==void 0){let r=S(e,t),i=Number(n.selfScoreFloor);r.self<i&&C(e,t,i,r.other)}if(n.otherScoreFloor!==void 0){let r=S(e,t),i=Number(n.otherScoreFloor);r.other<i&&C(e,t,r.self,i)}if(n.selfScoreCap!==void 0){let r=S(e,t),i=Number(n.selfScoreCap);r.self>i&&C(e,t,i,r.other)}if(n.otherScoreCap!==void 0){let r=S(e,t),i=Number(n.otherScoreCap);r.other>i&&C(e,t,r.self,i)}if(n.swapRoundScores){let n=S(e,t);C(e,t,n.other,n.self)}}function xe(e,t,n,r){let i=n.stack;if(!i)return;let a=Math.max(0,Number(i.maxStacks)||0),o=a?Math.min(a,r):r;o<=0||w(e,t,o*(Number(i.selfScorePerStack)||0),o*(Number(i.otherScorePerStack)||0))}function S(e,t){return t===`player`?{self:e.playerScore,other:e.opponentScore}:{self:e.opponentScore,other:e.playerScore}}function C(e,t,n,r){let i=S(e,t);w(e,t,Number(n)-i.self,Number(r)-i.other)}function w(e,t,n,r){let i=Number(n)||0,a=Number(r)||0;t===`player`?(e.playerScore+=i,e.opponentScore+=a,e.playerTraitScore+=i,e.opponentTraitScore+=a):(e.opponentScore+=i,e.playerScore+=a,e.opponentTraitScore+=i,e.playerTraitScore+=a)}function Se(e,t,n){if(!e||e.always)return!0;let r=t===`player`?n.playerAction:n.opponentAction,i=t===`player`?n.opponentAction:n.playerAction,a=t===`player`?n.history.playerTotal:n.history.opponentTotal,o=t===`player`?n.history.opponentTotal:n.history.playerTotal,s=t===`player`?`playerAction`:`opponentAction`,c=t===`player`?`opponentAction`:`playerAction`;if(e.round!==void 0&&n.round!==Number(e.round)||e.roundGte!==void 0&&n.round<Number(e.roundGte)||e.roundLte!==void 0&&n.round>Number(e.roundLte))return!1;if(e.roundModulo){let t=Math.max(1,Number(e.roundModulo.value)||1),r=Number(e.roundModulo.equals)||0;if(n.round%t!==r)return!1}return!(e.bothCooperate&&!(r===`cooperate`&&i===`cooperate`)||e.bothBetray&&!(r===`betray`&&i===`betray`)||e.selfCooperate&&r!==`cooperate`||e.selfBetray&&r!==`betray`||e.otherCooperate&&i!==`cooperate`||e.otherBetray&&i!==`betray`||e.selfExploitedOther&&!(r===`betray`&&i===`cooperate`)||e.selfWasExploited&&!(r===`cooperate`&&i===`betray`)||e.selfScoreLt!==void 0&&!(a<Number(e.selfScoreLt))||e.selfScoreLte!==void 0&&!(a<=Number(e.selfScoreLte))||e.selfScoreGte!==void 0&&!(a>=Number(e.selfScoreGte))||e.otherScoreLt!==void 0&&!(o<Number(e.otherScoreLt))||e.otherScoreLte!==void 0&&!(o<=Number(e.otherScoreLte))||e.otherScoreGte!==void 0&&!(o>=Number(e.otherScoreGte))||e.selfBehind&&!(a<o)||e.selfAhead&&!(a>o)||e.selfLastAction&&Ce(n.history,s)!==e.selfLastAction||e.otherLastAction&&Ce(n.history,c)!==e.otherLastAction||e.selfEverAction&&!n.history.rounds.some(t=>t[s]===e.selfEverAction)||e.otherEverAction&&!n.history.rounds.some(t=>t[c]===e.otherEverAction)||e.selfNeverAction&&n.history.rounds.some(t=>t[s]===e.selfNeverAction)||e.otherNeverAction&&n.history.rounds.some(t=>t[c]===e.otherNeverAction)||e.otherLastActions&&!we(n.history,c,e.otherLastActions)||e.selfLastActions&&!we(n.history,s,e.selfLastActions))}function Ce(e,t){return e.rounds[e.rounds.length-1]?.[t]||null}function we(e,t,n){if(!Array.isArray(n)||!n.length)return!0;if(e.rounds.length<n.length)return!1;let r=e.rounds.slice(-n.length);return n.every((e,n)=>r[n]?.[t]===e)}function Te(e,t,n,r,i){if(n.message)return n.message;let a=[];r&&a.push(`자신 ${De(r)}점`),i&&a.push(`상대 ${De(i)}점`);let o=a.length?a.join(`, `):`점수 변화 없음`;return`${e.name}의 특성 「${t.name}」 발동: ${o}`}function Ee(e){return Math.max(0,Math.min(1,Number(e)||0))}function De(e){let t=Number(e)||0;return t>0?`+${t}`:`${t}`}function Oe(e){return e===`cooperate`?`betray`:`cooperate`}function T(e,t=0){let n=Math.max(0,Math.min(1,Number(t)||0)),r=Math.random()<n;return{intendedAction:e,action:r?Oe(e):e,mistake:r}}function ke(e,t,n,r,i={}){if(D(e))return null;let a=T(g(n,e,`opponent`),i.mistakeRate),o=ue(t,a.action,r),s=pe({playerCharacter:i.playerCharacter||null,opponentCharacter:n,playerAction:t,opponentAction:a.action,history:e,baseScore:o,traitsEnabled:i.traitsEnabled!==!1}),c={round:e.rounds.length+1,playerAction:t,playerIntendedAction:t,playerMistake:!1,opponentAction:a.action,opponentIntendedAction:a.intendedAction,opponentMistake:a.mistake,basePlayerScore:o.playerScore,baseOpponentScore:o.opponentScore,playerTraitScore:s.playerTraitScore,opponentTraitScore:s.opponentTraitScore,traitEvents:s.traitEvents,playerScore:s.playerScore,opponentScore:s.opponentScore,message:Ne(o.message,s.traitMessages,!1,a.mistake)};return Me(e,c),c}function Ae(e,t,n,r,i={}){if(D(e))return null;let a=g(t,e,`player`),o=g(n,e,`opponent`),s=T(a,i.mistakeRate),c=T(o,i.mistakeRate),l=ue(s.action,c.action,r),u=pe({playerCharacter:t,opponentCharacter:n,playerAction:s.action,opponentAction:c.action,history:e,baseScore:l,traitsEnabled:i.traitsEnabled!==!1}),d={round:e.rounds.length+1,playerAction:s.action,playerIntendedAction:s.intendedAction,playerMistake:s.mistake,opponentAction:c.action,opponentIntendedAction:c.intendedAction,opponentMistake:c.mistake,basePlayerScore:l.playerScore,baseOpponentScore:l.opponentScore,playerTraitScore:u.playerTraitScore,opponentTraitScore:u.opponentTraitScore,traitEvents:u.traitEvents,playerScore:u.playerScore,opponentScore:u.opponentScore,message:Ne(l.message,u.traitMessages,s.mistake,c.mistake)};return Me(e,d),d}function E(e,t,n={}){for(;!D(e.history);)Ae(e.history,e.player,e.opponent,t,n);return e.history}function je(e,t=10,n=15){let r=[];for(let i=0;i<e.length;i+=1)for(let a=i+1;a<e.length;a+=1)r.push({player:e[i],opponent:e[a],history:d(t,n)});return r}function D(e){return e.rounds.length>=e.maxRounds||ee(e)}function Me(e,t){e.playerTotal=Math.max(0,e.playerTotal+t.playerScore),e.opponentTotal=Math.max(0,e.opponentTotal+t.opponentScore),e.playerDefeated=e.playerTotal<=0,e.opponentDefeated=e.opponentTotal<=0,t.playerTotalAfter=e.playerTotal,t.opponentTotalAfter=e.opponentTotal,e.rounds.push(t)}function Ne(e,t=[],n,r){let i=[e];return n&&i.push(`왼쪽 캐릭터가 실수로 반대 카드를 냈습니다.`),r&&i.push(`오른쪽 캐릭터가 실수로 반대 카드를 냈습니다.`),t.length&&i.push(`특성: ${t.join(` / `)}`),i.join(` `)}function Pe(e){return e.reduce((e,t)=>(e[t.id]=O(t.id),e),{})}function O(e){return{id:e,total:0,matches:0,wins:0,draws:0,losses:0,cooperate:0,betray:0}}function Fe(e,t){t.forEach(t=>{e[t.id]||(e[t.id]=O(t.id))}),Object.keys(e).forEach(n=>{t.some(e=>e.id===n)||delete e[n]})}function Ie(e){Object.values(e).forEach(e=>{e.total=0,e.matches=0,e.wins=0,e.draws=0,e.losses=0,e.cooperate=0,e.betray=0})}function Le(e,t,n,r){let i=e[t.id],a=e[n.id];!i||!a||(i.total+=r.playerTotal,a.total+=r.opponentTotal,i.matches+=1,a.matches+=1,r.rounds.forEach(e=>{e.playerAction===`cooperate`&&(i.cooperate+=1),e.playerAction===`betray`&&(i.betray+=1),e.opponentAction===`cooperate`&&(a.cooperate+=1),e.opponentAction===`betray`&&(a.betray+=1)}),r.playerTotal>r.opponentTotal?(i.wins+=1,a.losses+=1):r.playerTotal<r.opponentTotal?(a.wins+=1,i.losses+=1):(i.draws+=1,a.draws+=1))}function Re(e,t){return e.map(e=>{let n=t[e.id]||O(e.id);return{character:e,...n,average:n.matches?n.total/n.matches:0,actionTotal:n.cooperate+n.betray,cooperateRate:n.cooperate+n.betray>0?n.cooperate/(n.cooperate+n.betray):0}}).sort((e,t)=>t.total===e.total?t.wins===e.wins?t.average-e.average:t.wins-e.wins:t.total-e.total)}var ze=`cooperation-card-game.user-characters`;function Be(){try{let e=window.localStorage.getItem(ze);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>e&&e.id&&e.name&&e.strategy):[]}catch(e){return console.warn(`내 캐릭터를 불러오지 못했습니다.`,e),[]}}function Ve(e){try{window.localStorage.setItem(ze,JSON.stringify(e,null,2))}catch(e){console.warn(`내 캐릭터를 저장하지 못했습니다.`,e)}}function He(e,t){let n=A(e.get(`name`))||`내 캐릭터`,r=A(e.get(`avatarId`))||t[0]?.id,i=t.find(e=>e.id===r)||t[0],a=qe(e.get(`firstAction`),`cooperate`),o=A(e.get(`defaultActionMode`))||`randomByRate`,s=j(e.get(`cooperateRate`),0,100,60),c=j(e.get(`betrayRate`),0,100,40),l=A(e.get(`summary`))||`직접 만든 행동 조건으로 움직이는 내 캐릭터입니다.`,u=We(e),d=`user_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,f=Ke(a,o,s,c,u);return{id:d,name:n,originName:`User Character`,source:`user`,image:i?.image||``,imageFallback:n.slice(0,1),summary:l,personality:[`내 캐릭터`,`조건 ${u.length}개`,`협력 ${s}%`],cooperateRate:s/100,betrayRate:c/100,firstAction:a,customRules:u,strategyText:f,strategy:Ge(a,o,s,c,u),trait:Ue(n),strength:`직접 설정한 조건 순서에 따라 상대 행동을 읽고 대응할 수 있습니다.`,weakness:`조건이 너무 많거나 확률이 치우치면 반복 대결에서 패턴을 읽힐 수 있습니다.`,resultComment:{win:`${n}을 이겼습니다. 설정한 조건을 잘 파악했습니다.`,lose:`${n}에게 졌습니다. 설정한 조건이 이번 대결에서 강했습니다.`,draw:`${n}과 무승부입니다.`}}}function Ue(e){return{id:`user_custom_trait`,name:`사용자 전술`,description:`${e}이 직접 만든 기본 특성입니다. 뒤처진 협력과 배신 피해를 보정하지만 확률과 발동 제한이 있습니다.`,effects:[{id:`custom_behind_coop`,when:{bothCooperate:!0,selfBehind:!0},chance:.45,maxTriggers:3,cooldownRounds:1,selfScore:1,message:`${e}의 사용자 전술: 뒤처진 협력으로 자신 +1점`},{id:`custom_exploit_floor`,when:{selfWasExploited:!0},chance:.5,maxTriggers:2,selfScoreFloor:1,message:`${e}의 사용자 전술: 배신당해도 최소 1점 보장`}]}}function We(e){let t=[],n=k(e.get(`onTwoBetrays`)),r=k(e.get(`onLastBetray`)),i=k(e.get(`onEverBetray`)),a=k(e.get(`onLastCooperate`)),o=e.get(`useThreshold`)===`on`,s=j(e.get(`thresholdRate`),0,100,50)/100,c=k(e.get(`thresholdAction`))||`cooperate`,l=k(e.get(`thresholdFailAction`))||`betray`,u=e.get(`useBetrayThreshold`)===`on`,d=j(e.get(`betrayThresholdRate`),0,100,40)/100,f=k(e.get(`betrayThresholdAction`))||`betray`,ee=k(e.get(`betrayThresholdFailAction`))||`cooperate`,p=e.get(`useScoreGuard`)===`on`,m=j(e.get(`selfScoreLimit`),0,999,8),h=k(e.get(`selfScoreAction`))||`betray`,g=e.get(`useOpponentScoreAttack`)===`on`,_=j(e.get(`opponentScoreLimit`),0,999,25),v=k(e.get(`opponentScoreAction`))||`betray`,te=e.get(`useCycle`)===`on`,y=j(e.get(`cycleRound`),2,50,4),b=k(e.get(`cycleAction`))||`betray`,ne=e.get(`useSelfLimit`)===`on`,x=j(e.get(`selfBetrayLimit`),0,100,25)/100,re=k(e.get(`selfLimitAction`))||`betray`;return n&&t.push({label:`상대가 2번 연속 배신하면`,when:{opponentLastActions:[`betray`,`betray`]},then:n}),r&&t.push({label:`상대가 직전에 배신하면`,when:{opponentLastAction:`betray`},then:r}),i&&t.push({label:`상대가 한 번이라도 배신했으면`,when:{opponentEverAction:`betray`},then:i}),a&&t.push({label:`상대가 직전에 협력하면`,when:{opponentLastAction:`cooperate`},then:a}),o&&(t.push({label:`상대 협력률이 ${Math.round(s*100)}% 이상이면`,when:{opponentCooperateRateGte:s},then:c}),t.push({label:`상대 협력률이 ${Math.round(s*100)}% 미만이면`,when:{opponentCooperateRateLt:s},then:l})),u&&(t.push({label:`상대 배신률이 ${Math.round(d*100)}% 이상이면`,when:{opponentBetrayRateGte:d},then:f}),t.push({label:`상대 배신률이 ${Math.round(d*100)}% 미만이면`,when:{opponentBetrayRateLt:d},then:ee})),p&&t.push({label:`내 점수가 ${m}점 이하이면`,when:{selfScoreLte:m},then:h}),g&&t.push({label:`상대 점수가 ${_}점 이상이면`,when:{opponentScoreGte:_},then:v}),te&&t.push({label:`${y}라운드마다`,when:{roundModulo:{value:y,equals:0}},then:b}),ne&&t.push({label:`내 배신률이 ${Math.round(x*100)}% 이하이면`,when:{selfBetrayRateLte:x},then:re}),t}function Ge(e,t,n,r,i){let a=[{when:{round:1},then:e},...i.map(e=>({when:e.when,then:e.then}))];return t===`cooperate`?a.push({when:{always:!0},then:`cooperate`}):t===`betray`?a.push({when:{always:!0},then:`betray`}):a.push({when:{always:!0},then:{randomByRate:{cooperate:n,betray:r}}}),{type:`ruleSet`,defaultAction:e,rules:a}}function Ke(e,t,n,r,i){return`${e===`betray`?`첫 라운드는 배신`:`첫 라운드는 협력`}. ${i.length?i.map(e=>`${e.label} ${Je(e.then)}`).join(` · `):`추가 조건 없음`}. ${t===`cooperate`?`기본은 협력`:t===`betray`?`기본은 배신`:`기본은 협력 ${n}%, 배신 ${r}% 확률`}.`}function qe(e,t=`cooperate`){let n=A(e);return n===`betray`?`betray`:n===`cooperate`?`cooperate`:t}function k(e){let t=A(e);return t===`cooperate`?`cooperate`:t===`betray`?`betray`:``}function Je(e){return e===`betray`?`배신`:`협력`}function A(e){return String(e??``).trim().replace(/\s+/g,` `).slice(0,120)}function j(e,t,n,r){let i=Number(e);return Number.isNaN(i)?r:Math.max(t,Math.min(n,i))}var Ye=100,Xe=10,Ze=60,Qe=800,$e=1e-4,et=2;function tt(e,t,n=0,r=15,i=!0){let a={};return e.forEach(e=>{a[e.id]=Ye}),{type:`evolution`,characters:e,rounds:t,mistakeRate:n,initialScore:r,traitsEnabled:i,generation:0,population:a,generationMatches:[],generationStats:{},history:[],lastChampionId:null,lastAverageEarnedScore:0,stagnationCount:0,lastResolutionMode:`average`,lastResolutionLabel:`평균 순득점 기준`,lastResolutionDescription:`평균 순득점이 전체 평균보다 높으면 10마리 증가, 낮으면 10마리 감소합니다.`}}function nt(e,t){let n=M(e);if(n.length<2)return e;let r=ot(n),i=[],a=ct(e,n),o=Number(t.initialScore)||e.initialScore||15;for(let s=0;s<a;s+=1){let a={player:lt(n,e.population),opponent:lt(n,e.population),history:d(e.rounds,o)};E(a,t,{mistakeRate:e.mistakeRate,traitsEnabled:e.traitsEnabled}),ut(r,a,o),i.length<40&&i.push(a)}ft(r);let s=pt(e,n,r);return e.generation+=1,e.generationMatches=i,e.generationStats=r,e.lastChampionId=gt(r),e.lastAverageEarnedScore=ht(n,r),e.stagnationCount=s.stagnationCount,e.lastResolutionMode=s.mode,e.lastResolutionLabel=s.label,e.lastResolutionDescription=s.description,e.history.unshift({generation:e.generation,population:{...e.population},championId:e.lastChampionId,stats:r,averageEarnedScore:e.lastAverageEarnedScore,resolution:s}),e}function rt(e,t,n=10){for(let r=0;r<n&&!(M(e).length<2);r+=1)nt(e,t);return e}function M(e){return e.characters.filter(t=>(e.population[t.id]||0)>0)}function it(e){return e.characters.map(t=>{let n=e.generationStats[t.id]||st(t.id);return{character:t,population:e.population[t.id]||0,...n}}).sort((e,t)=>t.population===e.population?t.averageEarnedScore===e.averageEarnedScore?t.earnedScore===e.earnedScore?t.score-e.score:t.earnedScore-e.earnedScore:t.averageEarnedScore-e.averageEarnedScore:t.population-e.population)}function at(e){return e.lastChampionId&&e.characters.find(t=>t.id===e.lastChampionId)||null}function ot(e){return e.reduce((e,t)=>(e[t.id]=st(t.id),e),{})}function st(e){return{id:e,matches:0,wins:0,draws:0,losses:0,score:0,earnedScore:0,averageScore:0,averageEarnedScore:0,delta:0}}function ct(e,t){let n=t.reduce((t,n)=>t+Math.max(0,Number(e.population[n.id])||0),0);return Math.min(Qe,Math.max(Ze,Math.floor(n/2)))}function lt(e,t){let n=e.reduce((e,n)=>e+Math.max(0,Number(t[n.id])||0),0);if(n<=0)return e[Math.floor(Math.random()*e.length)];let r=Math.random()*n;for(let n of e)if(r-=Math.max(0,Number(t[n.id])||0),r<=0)return n;return e[e.length-1]}function ut(e,t,n){let r=m(t.history);dt(e,t.player.id,t.history.playerTotal,n,r===`player`,r===`opponent`),dt(e,t.opponent.id,t.history.opponentTotal,n,r===`opponent`,r===`player`),r===`draw`&&(e[t.player.id].draws+=1,e[t.opponent.id].draws+=1)}function dt(e,t,n,r,i,a){let o=e[t];o&&(o.matches+=1,o.score+=n,o.earnedScore+=n-r,i&&(o.wins+=1),a&&(o.losses+=1))}function ft(e){Object.values(e).forEach(e=>{e.averageScore=e.matches?e.score/e.matches:0,e.averageEarnedScore=e.matches?e.earnedScore/e.matches:0})}function pt(e,t,n){let r=ht(t,n);mt(n);let i=!1;if(t.forEach(e=>{let t=n[e.id];!t||t.matches<=0||(t.averageEarnedScore>r+$e?(t.delta=Xe,i=!0):t.averageEarnedScore<r-$e&&(t.delta=-10,i=!0))}),i)return N(e,n),{mode:`average`,label:`평균 순득점 기준`,description:`평균 순득점이 전체 평균보다 높은 캐릭터는 10마리 증가하고, 낮은 캐릭터는 10마리 감소했습니다.`,stagnationCount:0};let a=(e.stagnationCount||0)+1;if(a<et)return N(e,n),{mode:`stagnation`,label:`동률 유지 ${a}세대째`,description:`평균 순득점이 모두 같아서 이번 세대는 변화가 없습니다. ${et}세대 연속 동률이 되면 총 순득점 기준 균형 깨기가 발동됩니다.`,stagnationCount:a};mt(n);let o=[...t].sort((t,r)=>{let i=n[t.id],a=n[r.id];if((a?.earnedScore||0)!==(i?.earnedScore||0))return(a?.earnedScore||0)-(i?.earnedScore||0);let o=(e.population[r.id]||0)-(e.population[t.id]||0);return o===0?t.name.localeCompare(r.name,`ko`):o}),s=Math.floor(o.length/2),c=o.length-s;return o.forEach((e,t)=>{let r=n[e.id];r&&(t<s?r.delta=Xe:t>=c?r.delta=-10:r.delta=0)}),N(e,n),{mode:`tiebreak`,label:`총 순득점 균형 깨기`,description:`동률 상태가 이어져 총 순득점이 높은 캐릭터는 10마리 증가하고, 낮은 캐릭터는 10마리 감소했습니다. 총 순득점도 같으면 현재 개체 수가 많은 쪽이 우선합니다.`,stagnationCount:0}}function mt(e){Object.values(e).forEach(e=>{e.delta=0})}function N(e,t){Object.values(t).forEach(t=>{let n=e.population[t.id]||0;e.population[t.id]=Math.max(0,n+(t.delta||0))})}function ht(e,t){let n=e.map(e=>t[e.id]).filter(e=>e&&e.matches>0);return n.length?n.reduce((e,t)=>e+t.averageEarnedScore,0)/n.length:0}function gt(e){return Object.values(e).sort((e,t)=>t.averageEarnedScore===e.averageEarnedScore?t.earnedScore===e.earnedScore?t.score-e.score:t.earnedScore-e.earnedScore:t.averageEarnedScore-e.averageEarnedScore)[0]?.id||null}var _t=`cooperation_card_game_user_match_logs`,vt=100;function yt(e,t,n={}){let r=new Date,i=p(e.history),a=m(e.history),o=a===`player`?`나`:a===`opponent`?e.opponent.name:`무승부`,s=Ct(r,e.opponent.name),c=[];c.push(`협력카드게임 LOG`),c.push(`=`.repeat(32)),c.push(`기록 시간: ${Tt(r)}`),c.push(`게임 종류: 나 vs 캐릭터`),c.push(`내 캐릭터 이미지: ${e.playerAvatar?.image||`-`}`),c.push(`상대 캐릭터: ${e.opponent?.name||`-`}`),c.push(`라운드 수: ${e.history.rounds.length}/${e.history.maxRounds}`),c.push(`시작 점수: ${e.history.initialScore}`),c.push(`실수 확률: ${Math.round(Number(n.mistakeRate||0)*100)}%`),c.push(`특성 사용: ${n.traitsEnabled===!1?`꺼짐`:`켜짐`}`),c.push(``),c.push(`[점수 규칙]`),c.push(`서로 협력: ${P(t,`cooperate`,`cooperate`)}`),c.push(`내 협력 / 상대 배신: ${P(t,`cooperate`,`betray`)}`),c.push(`내 배신 / 상대 협력: ${P(t,`betray`,`cooperate`)}`),c.push(`서로 배신: ${P(t,`betray`,`betray`)}`),c.push(``),c.push(`[최종 결과]`),c.push(`내 점수: ${e.history.playerTotal}`),c.push(`상대 점수: ${e.history.opponentTotal}`),c.push(`승자: ${o}`),c.push(`내 협력/배신: ${i.playerCooperate}/${i.playerBetray}`),c.push(`상대 협력/배신: ${i.opponentCooperate}/${i.opponentBetray}`),c.push(``),c.push(`[라운드별 기록]`),e.history.rounds.forEach(e=>{c.push([`${e.round}라운드`,`내 선택=${Et(e.playerAction)}`,`상대 선택=${Et(e.opponentAction)}`,`점수변화=${F(e.playerScore)} / ${F(e.opponentScore)}`,`기본점수=${F(e.basePlayerScore??e.playerScore)} / ${F(e.baseOpponentScore??e.opponentScore)}`,`특성점수=${F(e.playerTraitScore||0)} / ${F(e.opponentTraitScore||0)}`,`누적=${e.playerTotalAfter??`-`} / ${e.opponentTotalAfter??`-`}`,e.opponentMistake?`상대 실수=있음`:`상대 실수=없음`,e.traitEvents?.length?`특성=${e.traitEvents.map(e=>e.message).join(` / `)}`:`특성=없음`].join(` | `))});let l=`${c.join(`
`)}\n`;return{id:`log_${r.getTime()}_${Math.random().toString(36).slice(2,8)}`,createdAt:r.toISOString(),fileName:s,text:l,opponentId:e.opponent?.id||``,opponentName:e.opponent?.name||``,playerScore:e.history.playerTotal,opponentScore:e.history.opponentTotal,winner:a}}function bt(e){let t=xt();t.unshift(e);let n=t.slice(0,vt);return localStorage.setItem(_t,JSON.stringify(n)),n}function xt(){try{let e=localStorage.getItem(_t),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch(e){return console.warn(`LOG 기록을 불러오지 못했습니다.`,e),[]}}function St(e){if(!e?.text)return;let t=new Blob([e.text],{type:`text/plain;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=e.fileName||`협력카드게임.log`,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),500)}function P(e,t,n){let r=e.scores.find(e=>e.player===t&&e.opponent===n);return r?`${F(r.playerScore)} / ${F(r.opponentScore)}`:`-`}function Ct(e,t){return`협력카드게임_${e.toISOString().replace(/[-:]/g,``).replace(/\.\d{3}Z$/,``)}_나_vs_${wt(t||`상대`)}.log`}function wt(e){return String(e).replace(/[\\/:*?"<>|]/g,`_`).replace(/\s+/g,`_`).slice(0,40)}function Tt(e){return e.toLocaleString(`ko-KR`,{hour12:!1})}function Et(e){return e===`cooperate`?`협력`:e===`betray`?`배신`:e||`-`}function F(e){let t=Number(e)||0;return t>0?`+${t}`:`${t}`}function I(e,t={}){let n=t.selected?`is-selected`:``,r=t.role?`data-select-role="${B(t.role)}"`:``,i=jt(e),a=(e.personality||[]).slice(0,3).map(e=>`<span>${B(e)}</span>`).join(``),o=e.trait?.name||``,s=Ot(e),c=Math.round(Number(e.cooperateRate||0)*100),l=Math.round(Number(e.betrayRate||0)*100);return`
    <button class="strategy-card ${n}" data-character-id="${B(e.id)}" ${r} type="button">
      <div class="character-image-wrap" data-fallback="${B(e.imageFallback||e.name?.slice(0,1)||`?`)}">
        ${i?`<img src="${B(i)}" alt="${B(e.name)}" onerror="this.remove(); this.parentElement.classList.add('image-missing');" />`:``}
      </div>
      <div class="strategy-card-body">
        <strong>${B(e.name)}</strong>
        <small>${B(e.summary)}</small>
        <div class="rate-line">
          <span>협력 ${c}%</span>
          <span>배신 ${l}%</span>
        </div>
        ${o?`<div class="trait-line" data-trait-detail="${B(s)}" tabindex="0">특성 · ${B(o)}</div>`:``}
        <div class="tag-list">${a}</div>
      </div>
    </button>
  `}function Dt(e,t={}){return`
    <button class="avatar-card image-only ${t.selected?`is-selected`:``}" data-avatar-id="${B(e.id)}" type="button" aria-label="내 이미지 선택">
      <img src="${B(e.image)}" alt="내 이미지" />
    </button>
  `}function L(e,t=``){let n=jt(e);return`
    <div class="small-character ${B(t)}">
      <div class="character-image-wrap" data-fallback="${B(e.imageFallback||e.name?.slice(0,1)||`?`)}">
        ${n?`<img src="${B(n)}" alt="${B(e.name)}" onerror="this.remove(); this.parentElement.classList.add('image-missing');" />`:``}
      </div>
      <span>${B(e.name)}</span>
    </div>
  `}function Ot(e){let t=e?.trait;if(!t?.name)return``;let n=[`특성: ${t.name}`];return t.description&&n.push(t.description),(Array.isArray(t.effects)?t.effects:[]).forEach((e,t)=>{let r=At(e.when||{}),i=kt(e);n.push(`${t+1}. ${r} → ${i}`)}),n.join(`
`)}function kt(e){let t=[],n=Number(e.selfScore||0),r=Number(e.otherScore||0);if(n&&t.push(`자신 ${R(n)}`),r&&t.push(`상대 ${R(r)}`),e.stealFromOther!==void 0&&t.push(`상대 점수 ${e.stealFromOther} 훔침`),e.giveToOther!==void 0&&t.push(`상대에게 ${e.giveToOther} 양보`),e.copyOtherScoreRate!==void 0&&t.push(`상대 점수 ${Math.round(Number(e.copyOtherScoreRate)*100)}% 복사`),e.copySelfScoreToOtherRate!==void 0&&t.push(`내 점수 ${Math.round(Number(e.copySelfScoreToOtherRate)*100)}%를 상대도 획득`),e.selfScoreMultiplier!==void 0&&t.push(`내 이번 점수 ×${e.selfScoreMultiplier}`),e.otherScoreMultiplier!==void 0&&t.push(`상대 이번 점수 ×${e.otherScoreMultiplier}`),e.selfScoreFloor!==void 0&&t.push(`내 이번 점수 최소 ${e.selfScoreFloor}`),e.otherScoreFloor!==void 0&&t.push(`상대 이번 점수 최소 ${e.otherScoreFloor}`),e.selfScoreCap!==void 0&&t.push(`내 이번 점수 최대 ${e.selfScoreCap}`),e.otherScoreCap!==void 0&&t.push(`상대 이번 점수 최대 ${e.otherScoreCap}`),e.swapRoundScores&&t.push(`이번 라운드 점수 교환`),e.stack){let n=[];e.stack.selfScorePerStack&&n.push(`스택당 자신 ${R(e.stack.selfScorePerStack)}`),e.stack.otherScorePerStack&&n.push(`스택당 상대 ${R(e.stack.otherScorePerStack)}`),e.stack.maxStacks&&n.push(`최대 ${e.stack.maxStacks}스택`),n.length&&t.push(`스택: ${n.join(`, `)}`)}let i=[];return e.chance!==void 0&&i.push(`확률 ${Math.round(Number(e.chance)*100)}%`),e.maxTriggers!==void 0&&i.push(`최대 ${e.maxTriggers}회`),e.oncePerMatch&&i.push(`한 경기 1회`),e.cooldownRounds!==void 0&&i.push(`${e.cooldownRounds}라운드 쿨다운`),i.length&&t.push(`제한: ${i.join(`, `)}`),t.length?t.join(` / `):`점수 변화 없음`}function R(e){let t=Number(e)||0;return t>0?`+${t}`:`${t}`}function At(e){let t=[];return e.always&&t.push(`항상`),e.bothCooperate&&t.push(`둘 다 협력`),e.bothBetray&&t.push(`둘 다 배신`),e.selfExploitedOther&&t.push(`자신 배신 · 상대 협력`),e.selfWasExploited&&t.push(`자신 협력 · 상대 배신`),e.selfCooperate&&t.push(`자신 협력`),e.selfBetray&&t.push(`자신 배신`),e.otherCooperate&&t.push(`상대 협력`),e.otherBetray&&t.push(`상대 배신`),e.round&&t.push(`${e.round}라운드`),e.roundGte&&t.push(`${e.roundGte}라운드 이후`),e.roundLte&&t.push(`${e.roundLte}라운드까지`),e.roundModulo&&t.push(`${e.roundModulo.value}라운드마다`),e.selfBehind&&t.push(`내가 뒤짐`),e.selfAhead&&t.push(`내가 앞섬`),e.selfScoreLte!==void 0&&t.push(`내 점수 ${e.selfScoreLte} 이하`),e.otherScoreLte!==void 0&&t.push(`상대 점수 ${e.otherScoreLte} 이하`),e.selfLastAction&&t.push(`직전 내 카드 ${z(e.selfLastAction)}`),e.otherLastAction&&t.push(`직전 상대 카드 ${z(e.otherLastAction)}`),e.selfEverAction&&t.push(`내가 이전에 ${z(e.selfEverAction)}함`),e.otherEverAction&&t.push(`상대가 이전에 ${z(e.otherEverAction)}함`),e.selfNeverAction&&t.push(`나는 아직 ${z(e.selfNeverAction)} 안 함`),e.otherNeverAction&&t.push(`상대는 아직 ${z(e.otherNeverAction)} 안 함`),Array.isArray(e.selfLastActions)&&t.push(`내 최근 패턴 ${e.selfLastActions.map(z).join(`-`)}`),Array.isArray(e.otherLastActions)&&t.push(`상대 최근 패턴 ${e.otherLastActions.map(z).join(`-`)}`),t.length?t.join(` · `):`조건 충족 시`}function z(e){return e===`betray`?`배신`:e===`cooperate`?`협력`:e}function jt(e){return e?.image||``}function B(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}var Mt=[{id:`user_vs_character`,title:`나 vs 캐릭터 1:1`,desc:`내가 직접 협력/배신 카드를 고릅니다. 이 결과는 전체 결과판에 반영하지 않습니다.`},{id:`character_vs_character`,title:`캐릭터 vs 캐릭터 1:1`,desc:`선택한 두 캐릭터의 대결을 한 라운드씩 넘겨 봅니다. 반영하기 전까지 결과판에 들어가지 않습니다.`},{id:`all_characters`,title:`캐릭터들끼리`,desc:`참가 캐릭터를 직접 고르면 조합은 자동으로 정해집니다. 반영하기 전까지 결과판에 들어가지 않습니다.`},{id:`evolution`,title:`100마리 생존전`,desc:`종류별 100마리씩 시작하고, 세대 평균 순득점이 높으면 +10마리·낮으면 -10마리입니다.`}];function Nt(e,t,n){let r=t.settings.rounds,i=Math.round(t.settings.mistakeRate*100),a=t.settings.traitsEnabled!==!1,o=Re(t.characters,t.records);e.innerHTML=`
    <main class="app-shell">
      <section class="hero-panel">
        <div>
          <p class="eyebrow">협력 · 배신 · 생존 점수</p>
          <h1>협력카드게임</h1>
          <p class="hero-copy">
            모두 ${t.rules.initialScore}점으로 시작합니다. 협력과 배신 결과에 따라 점수가 오르거나 내려가고,
            0점 이하가 되면 즉시 패배합니다.
          </p>
        </div>
        <div class="hero-rule-card">
          <div class="rule-card-head">
            <strong>점수 규칙</strong>
            <button class="rule-custom-button" data-action="open-rule-panel" type="button">규칙 커스텀</button>
          </div>
          ${Pt(t.rules)}
        </div>
      </section>

      ${t.rulePanelOpen?Ft(t.rules):``}

      <section class="setup-panel game-panel">
        <div class="section-title compact-title">
          <h2>게임 설정</h2>
          <p>게임 종류와 라운드 수, 캐릭터 실수 확률과 특성 사용 여부를 정합니다.</p>
        </div>
        <div class="mode-grid four-mode-grid">
          ${Mt.map(e=>`
            <button class="mode-card ${t.mode===e.id?`is-selected`:``}" data-mode="${e.id}" type="button">
              <strong>${B(e.title)}</strong>
              <span>${B(e.desc)}</span>
            </button>
          `).join(``)}
        </div>
        <form class="setting-form" data-setting-form>
          <label>
            <span>라운드 수</span>
            <input name="rounds" type="number" min="1" max="200" value="${r}" />
          </label>
          <label>
            <span>캐릭터 실수 확률</span>
            <input name="mistakeRate" type="number" min="0" max="100" value="${i}" />
            <em>%</em>
          </label>
          <label class="checkbox-setting trait-toggle-setting">
            <input name="traitsEnabled" type="checkbox" value="1" ${a?`checked`:``} />
            <span>특성 사용</span>
            <small>캐릭터 고유 능력을 전투 점수에 반영합니다.</small>
          </label>
          <button class="primary-button" type="submit">시작</button>
        </form>
        ${t.notice?`<p class="notice-text">${B(t.notice)}</p>`:``}
      </section>

      ${t.mode===`user_vs_character`?It(t):``}

      <section class="setup-panel character-panel">
        <div class="section-title compact-title">
          <div>
            <h2>${Kt(t.mode)}</h2>
            <p>${qt(t.mode)}</p>
          </div>
          ${t.mode===`user_vs_character`?``:`<button class="primary-button compact-button" data-action="open-custom-character" type="button">내 캐릭터 추가</button>`}
        </div>
        ${Lt(t)}
        ${t.mode!==`user_vs_character`&&t.customCharacterPanelOpen?zt(t):``}
      </section>

      <section class="setup-panel board-panel">
        <div class="section-title compact-title">
          <h2>전체 결과판</h2>
          <p>처음에는 모두 0점입니다. 내 직접 플레이와 생존전은 누적 결과판에 반영하지 않습니다.</p>
        </div>
        ${Bt(o)}
        <div class="action-bar small-gap">
          <button class="secondary-button" data-action="reset-records" type="button">결과판 0으로 초기화</button>
          <button class="secondary-button" data-action="show-board" type="button">결과판 크게 보기</button>
        </div>
      </section>
    </main>
  `,Vt(e,n),Ht(e,t,n),Ut(e,n),Wt(e,t,n),Gt(e,t,n),e.querySelector(`[data-setting-form]`).addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(e.currentTarget);n.startSelectedMode({rounds:t.get(`rounds`),mistakeRate:t.get(`mistakeRate`),traitsEnabled:t.get(`traitsEnabled`)===`1`})}),e.querySelector(`[data-action="reset-records"]`).addEventListener(`click`,n.resetRecords),e.querySelector(`[data-action="show-board"]`).addEventListener(`click`,n.showTournament)}function Pt(e){return`
    <span>시작 점수: ${e.initialScore}점</span>
    <span>서로 협력: ${U(H(e,`cooperate`,`cooperate`).playerScore)} / ${U(H(e,`cooperate`,`cooperate`).opponentScore)}</span>
    <span>한쪽 배신: 배신 ${U(H(e,`betray`,`cooperate`).playerScore)} / 당함 ${U(H(e,`cooperate`,`betray`).playerScore)}</span>
    <span>서로 배신: ${U(H(e,`betray`,`betray`).playerScore)} / ${U(H(e,`betray`,`betray`).opponentScore)}</span>
    <span>0점 이하: 패배</span>
  `}function Ft(e){return`
    <section class="setup-panel rule-edit-panel">
      <div class="section-title compact-title">
        <div>
          <h2>규칙 커스텀</h2>
          <p>새 게임부터 적용됩니다. 캐릭터 결과판은 필요하면 0으로 초기화하세요.</p>
        </div>
        <button class="text-button" data-action="close-rule-panel" type="button">닫기</button>
      </div>
      <form class="rule-form" data-rule-form>
        <label><span>시작 점수</span><input name="initialScore" type="number" min="1" max="999" value="${e.initialScore}" /></label>
        <label><span>서로 협력</span><input name="cooperateScore" type="number" min="-99" max="99" value="${H(e,`cooperate`,`cooperate`).playerScore}" /></label>
        <label><span>배신 성공</span><input name="betrayGain" type="number" min="-99" max="99" value="${H(e,`betray`,`cooperate`).playerScore}" /></label>
        <label><span>배신당함</span><input name="betrayedLoss" type="number" min="-99" max="99" value="${H(e,`cooperate`,`betray`).playerScore}" /></label>
        <label><span>서로 배신</span><input name="bothBetrayScore" type="number" min="-99" max="99" value="${H(e,`betray`,`betray`).playerScore}" /></label>
        <div class="rule-form-actions">
          <button class="secondary-button" data-action="close-rule-panel-bottom" type="button">취소</button>
          <button class="primary-button" type="submit">규칙 적용</button>
        </div>
      </form>
    </section>
  `}function It(e){return`
    <section class="setup-panel player-panel">
      <div class="section-title compact-title">
        <h2>내 캐릭터 설정</h2>
        <p>나 vs 캐릭터에서 화면에 보이는 이미지만 고릅니다.</p>
      </div>
      <div class="avatar-strip" data-select-group="player-avatar">
        ${e.playerAvatars.map(t=>Dt(t,{selected:t.id===e.playerAvatar?.id})).join(``)}
      </div>
    </section>
  `}function Lt(e){return e.mode===`all_characters`||e.mode===`evolution`?`
      <div class="all-mode-notice">
        <strong>참가 캐릭터 ${e.selectedBattleCharacterIds.length}명 선택됨</strong>
        <span>${e.mode===`evolution`?`선택한 종류별로 100마리씩 시작하고 평균 순득점으로 증감합니다.`:`선택한 캐릭터끼리 가능한 조합을 자동으로 대결합니다.`}</span>
      </div>
      ${Rt(e)}
      <div class="strategy-strip full-width participant-grid" data-select-group="battle-characters">
        ${e.characters.map(t=>I(t,{selected:e.selectedBattleCharacterIds.includes(t.id),role:`battle-character`})).join(``)}
      </div>
    `:e.mode===`character_vs_character`?`
      ${Rt(e)}
      <div class="duel-summary-row">
        <article class="duel-selected-card">
          <b>왼쪽</b>
          ${L(e.leftCharacter)}
        </article>
        <article class="duel-selected-card">
          <b>오른쪽</b>
          ${L(e.rightCharacter)}
        </article>
      </div>
      <div class="duel-select-grid fixed-duel-grid">
        <div>
          <h3>왼쪽 캐릭터</h3>
          <div class="duel-option-grid" data-select-group="left-character">
            ${e.characters.map(t=>I(t,{selected:t.id===e.leftCharacter?.id,role:`left-character`})).join(``)}
          </div>
        </div>
        <div>
          <h3>오른쪽 캐릭터</h3>
          <div class="duel-option-grid" data-select-group="right-character">
            ${e.characters.map(t=>I(t,{selected:t.id===e.rightCharacter?.id,role:`right-character`})).join(``)}
          </div>
        </div>
      </div>
    `:`
    <div class="strategy-strip full-width participant-grid" data-select-group="opponent-character">
      ${e.characters.map(t=>I(t,{selected:t.id===e.opponentCharacter?.id,role:`opponent-character`})).join(``)}
    </div>
  `}function Rt(e){return e.userCharacters.length?`
    <div class="my-character-list">
      <h3>추가한 내 캐릭터</h3>
      <div class="my-character-grid">
        ${e.userCharacters.map(e=>`
          <article class="my-character-item">
            ${L(e)}
            <p>${B(e.strategyText)}</p>
            <button class="text-button" data-remove-user-character="${B(e.id)}" type="button">삭제</button>
          </article>
        `).join(``)}
      </div>
    </div>
  `:``}function V(e=!0){return`
    ${e?`<option value="none">사용 안 함</option>`:``}
    <option value="cooperate">협력</option>
    <option value="betray">배신</option>
  `}function zt(e){let t=e.customCharacterImageId||e.playerAvatars[0]?.id;return`
    <form class="custom-character-panel" data-custom-character-form>
      <div class="section-title compact-title">
        <div>
          <h2>내 캐릭터 만들기</h2>
          <p>이름, 이미지, 세부 조건을 직접 조합해서 캐릭터 대결에 넣습니다.</p>
        </div>
        <button class="text-button" data-action="close-custom-character" type="button">닫기</button>
      </div>

      <div class="custom-form-grid">
        <label>
          <span>캐릭터 이름</span>
          <input name="name" type="text" maxlength="24" placeholder="예: 내 전략가" required />
        </label>
        <label>
          <span>첫 카드</span>
          <select name="firstAction">
            <option value="cooperate">협력</option>
            <option value="betray">배신</option>
          </select>
        </label>
        <label>
          <span>기본 행동</span>
          <select name="defaultActionMode">
            <option value="randomByRate">아래 확률로 선택</option>
            <option value="cooperate">항상 협력</option>
            <option value="betray">항상 배신</option>
          </select>
        </label>
        <label>
          <span>협력 확률</span>
          <input name="cooperateRate" type="number" min="0" max="100" value="60" />
        </label>
        <label>
          <span>배신 확률</span>
          <input name="betrayRate" type="number" min="0" max="100" value="40" />
        </label>
        <label class="wide-field">
          <span>설명</span>
          <input name="summary" type="text" maxlength="80" placeholder="예: 상대 배신에는 강하게 반응하지만 기본은 협력합니다." />
        </label>
      </div>

      <div class="condition-builder">
        <h3>행동 조건</h3>
        <div class="condition-grid">
          <label><span>상대가 2번 연속 배신하면</span><select name="onTwoBetrays">${V()}</select></label>
          <label><span>상대가 직전에 배신하면</span><select name="onLastBetray">${V()}</select></label>
          <label><span>상대가 한 번이라도 배신했으면</span><select name="onEverBetray">${V()}</select></label>
          <label><span>상대가 직전에 협력하면</span><select name="onLastCooperate">${V()}</select></label>
        </div>

        <div class="condition-option-block">
          <label class="checkbox-label"><input name="useThreshold" type="checkbox" /> 상대 협력률 조건 사용</label>
          <div class="condition-grid">
            <label><span>협력률 기준</span><input name="thresholdRate" type="number" min="0" max="100" value="50" /></label>
            <label><span>기준 이상이면</span><select name="thresholdAction">${V(!1)}</select></label>
            <label><span>기준 미만이면</span><select name="thresholdFailAction"><option value="cooperate">협력</option><option value="betray" selected>배신</option></select></label>
          </div>
        </div>

        <div class="condition-option-block">
          <label class="checkbox-label"><input name="useBetrayThreshold" type="checkbox" /> 상대 배신률 조건 사용</label>
          <div class="condition-grid">
            <label><span>배신률 기준</span><input name="betrayThresholdRate" type="number" min="0" max="100" value="40" /></label>
            <label><span>기준 이상이면</span><select name="betrayThresholdAction"><option value="cooperate">협력</option><option value="betray" selected>배신</option></select></label>
            <label><span>기준 미만이면</span><select name="betrayThresholdFailAction">${V(!1)}</select></label>
          </div>
        </div>

        <div class="condition-option-block">
          <label class="checkbox-label"><input name="useScoreGuard" type="checkbox" /> 내 점수 위험 조건 사용</label>
          <div class="condition-grid">
            <label><span>내 점수가 이하이면</span><input name="selfScoreLimit" type="number" min="0" max="999" value="8" /></label>
            <label><span>낼 카드</span><select name="selfScoreAction"><option value="cooperate">협력</option><option value="betray" selected>배신</option></select></label>
          </div>
        </div>

        <div class="condition-option-block">
          <label class="checkbox-label"><input name="useOpponentScoreAttack" type="checkbox" /> 상대 점수 견제 조건 사용</label>
          <div class="condition-grid">
            <label><span>상대 점수가 이상이면</span><input name="opponentScoreLimit" type="number" min="0" max="999" value="25" /></label>
            <label><span>낼 카드</span><select name="opponentScoreAction"><option value="cooperate">협력</option><option value="betray" selected>배신</option></select></label>
          </div>
        </div>

        <div class="condition-option-block">
          <label class="checkbox-label"><input name="useCycle" type="checkbox" /> 특정 라운드마다 행동</label>
          <div class="condition-grid">
            <label><span>몇 라운드마다</span><input name="cycleRound" type="number" min="2" max="50" value="4" /></label>
            <label><span>그때 낼 카드</span><select name="cycleAction"><option value="cooperate">협력</option><option value="betray" selected>배신</option></select></label>
          </div>
        </div>

        <div class="condition-option-block">
          <label class="checkbox-label"><input name="useSelfLimit" type="checkbox" /> 내 배신률 제한 조건 사용</label>
          <div class="condition-grid">
            <label><span>내 배신률 기준</span><input name="selfBetrayLimit" type="number" min="0" max="100" value="25" /></label>
            <label><span>기준 이하이면</span><select name="selfLimitAction"><option value="cooperate">협력</option><option value="betray" selected>배신</option></select></label>
          </div>
        </div>
      </div>

      <input type="hidden" name="avatarId" value="${B(t||``)}" data-custom-avatar-input />
      <div class="custom-avatar-select">
        <strong>이미지 선택</strong>
        <div class="avatar-strip" data-select-group="custom-character-avatar">
          ${e.playerAvatars.map(e=>Dt(e,{selected:e.id===t})).join(``)}
        </div>
      </div>

      <div class="action-bar">
        <button class="secondary-button" data-action="close-custom-character-bottom" type="button">취소</button>
        <button class="primary-button" type="submit">캐릭터 추가</button>
      </div>
    </form>
  `}function Bt(e){return`
    <div class="mini-ranking upgraded-mini-ranking">
      ${e.map((e,t)=>`
        <div class="mini-rank-row upgraded-mini-row ${t===0&&e.total>0?`is-winner`:``}">
          <b>${t+1}</b>
          <div class="mini-rank-character">
            ${L(e.character)}
            <span>${B(e.character.source===`user`?`내 캐릭터`:`기본 캐릭터`)}</span>
          </div>
          <strong>${Math.round(e.total)}점</strong>
          <small>${e.matches}전 ${e.wins}승 ${e.draws}무 ${e.losses}패 · 협력 ${e.actionTotal?Math.round(e.cooperateRate*100):0}%</small>
        </div>
      `).join(``)}
    </div>
  `}function Vt(e,t){let n=e.querySelector(`[data-action="open-rule-panel"]`);n&&n.addEventListener(`click`,t.openRulePanel),e.querySelectorAll(`[data-action="close-rule-panel"], [data-action="close-rule-panel-bottom"]`).forEach(e=>{e.addEventListener(`click`,t.closeRulePanel)});let r=e.querySelector(`[data-rule-form]`);r&&r.addEventListener(`submit`,e=>{e.preventDefault(),t.applyRuleSettings(new FormData(e.currentTarget))})}function Ht(e,t,n){let r=e.querySelector(`[data-select-group="player-avatar"]`);r&&r.addEventListener(`click`,e=>{let r=e.target.closest(`[data-avatar-id]`);if(!r)return;let i=t.playerAvatars.find(e=>e.id===r.dataset.avatarId);i&&n.selectPlayerAvatar(i)})}function Ut(e,t){e.querySelectorAll(`[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>t.updateMode(e.dataset.mode))})}function Wt(e,t,n){e.querySelectorAll(`[data-character-id]`).forEach(e=>{e.addEventListener(`click`,()=>{let r=t.characters.find(t=>t.id===e.dataset.characterId);if(!r)return;let i=e.dataset.selectRole;i===`left-character`&&n.selectLeftCharacter(r),i===`right-character`&&n.selectRightCharacter(r),i===`opponent-character`&&n.selectOpponent(r),i===`battle-character`&&n.toggleBattleCharacter(r)})})}function Gt(e,t,n){let r=e.querySelector(`[data-action="open-custom-character"]`);r&&r.addEventListener(`click`,n.openCustomCharacterPanel),e.querySelectorAll(`[data-action="close-custom-character"], [data-action="close-custom-character-bottom"]`).forEach(e=>{e.addEventListener(`click`,n.closeCustomCharacterPanel)}),e.querySelectorAll(`[data-remove-user-character]`).forEach(e=>{e.addEventListener(`click`,()=>n.removeUserCharacter(e.dataset.removeUserCharacter))});let i=e.querySelector(`[data-select-group="custom-character-avatar"]`);i&&i.addEventListener(`click`,t=>{let r=t.target.closest(`[data-avatar-id]`);if(!r)return;n.selectCustomCharacterAvatar(r.dataset.avatarId);let a=e.querySelector(`[data-custom-avatar-input]`);a&&(a.value=r.dataset.avatarId),i.querySelectorAll(`[data-avatar-id]`).forEach(e=>e.classList.toggle(`is-selected`,e.dataset.avatarId===r.dataset.avatarId))});let a=e.querySelector(`[data-custom-character-form]`);a&&a.addEventListener(`submit`,e=>{e.preventDefault();let r=new FormData(e.currentTarget);r.set(`avatarId`,t.customCharacterImageId||t.playerAvatars[0]?.id||``),n.addUserCharacter(r)})}function Kt(e){return e===`character_vs_character`?`대결 캐릭터 선택`:e===`all_characters`?`참가 캐릭터 선택`:e===`evolution`?`생존전 참가 캐릭터 선택`:`상대 캐릭터 선택`}function qt(e){return e===`character_vs_character`?`자동으로 대결할 두 캐릭터를 고릅니다. 내 캐릭터를 추가해서 대결에 넣을 수도 있습니다.`:e===`all_characters`?`캐릭터를 직접 고르면 대결 조합은 자동으로 정해집니다. 추가한 내 캐릭터도 참가시킬 수 있습니다.`:e===`evolution`?`종류별 100마리로 시작합니다. 한 세대에서 평균 순득점이 전체 평균보다 높으면 +10마리, 낮으면 -10마리입니다.`:`내가 직접 상대할 캐릭터를 고릅니다.`}function H(e,t,n){return e.scores.find(e=>e.player===t&&e.opponent===n)||{playerScore:0,opponentScore:0}}function U(e){let t=Number(e)||0;return t>0?`+${t}`:`${t}`}function W(e,t){return e?`
    <div class="action-card ${e}">
      <img src="${fe(e,t)}" alt="${B(de(e,t))}" />
      <span>${B(de(e,t))}</span>
    </div>
  `:`<div class="empty-card">?</div>`}function Jt(e,t,n){let{rules:r,history:i,playerAvatar:a,opponentCharacter:o}=t,s=D(i),c=Math.min(i.rounds.length+1,i.maxRounds),l=s?m(i):null,u=t.settings.traitsEnabled?`특성이 켜져 있습니다.`:`특성이 꺼져 있습니다.`;e.innerHTML=`
    <main class="app-shell battle-shell">
      <section class="battle-header">
        <button class="text-button" data-action="back" type="button">← 설정으로</button>
        <div>
          <p class="eyebrow">나 vs 캐릭터 · ${c} / ${i.maxRounds} · 시작 ${r.initialScore}점</p>
          <h1>나 vs ${B(o.name)}</h1>
          <p>이 게임은 전체 결과판에 반영되지 않습니다.</p>
        </div>
        <button class="secondary-button" data-action="restart" type="button">다시 시작</button>
      </section>

      <section class="score-board">
        <div class="score-person">
          <img src="${B(a.image)}" alt="${B(a.name)}" />
          <span>나</span>
          <strong>${i.playerTotal}</strong>
        </div>
        <div class="score-center">VS</div>
        <div class="score-person opponent">
          ${L(o)}
          <strong>${i.opponentTotal}</strong>
        </div>
      </section>

      <section class="throw-zone" data-throw-zone>
        <strong>카드 던지는 곳</strong>
        <span>아래 카드를 이 영역으로 드래그해서 던지면 바로 적용됩니다.</span>
      </section>

      <section class="round-table-wrap">
        ${Xt(t)}
      </section>

      <section class="message-panel ${s?`finished`:``}">
        <p>${$t(i,s,l)}</p>
        <small>${s?`결과 화면에서 상대의 행동 방식을 확인할 수 있습니다.`:`${u} 상대는 자기 성격에 맞춰 카드를 냅니다. 0점이 되면 즉시 패배합니다.`}</small>
      </section>

      <section class="card-controls">
        ${s?Qt():Zt(r)}
      </section>
    </main>
  `,e.querySelector(`[data-action="back"]`).addEventListener(`click`,n.showSelect),e.querySelector(`[data-action="restart"]`).addEventListener(`click`,n.replay),s?(e.querySelector(`[data-action="result"]`).addEventListener(`click`,n.showResult),e.querySelector(`[data-action="select"]`).addEventListener(`click`,n.showSelect)):(e.querySelector(`[data-action="cooperate"]`).addEventListener(`click`,()=>d(`cooperate`)),e.querySelector(`[data-action="betray"]`).addEventListener(`click`,()=>d(`betray`)),Yt(e,d));function d(e){ke(i,e,o,r,{mistakeRate:t.settings.mistakeRate,traitsEnabled:t.settings.traitsEnabled}),n.saveUserMatchLogIfNeeded(),n.rerender()}}function Yt(e,t){let n=e.querySelector(`[data-throw-zone]`),r=e.querySelectorAll(`[data-drag-card]`);!n||!r.length||(r.forEach(e=>{e.addEventListener(`dragstart`,t=>{e.classList.add(`is-dragging`),n.classList.add(`is-ready`),t.dataTransfer.effectAllowed=`move`,t.dataTransfer.setData(`text/plain`,e.dataset.dragCard)}),e.addEventListener(`dragend`,()=>{e.classList.remove(`is-dragging`),n.classList.remove(`is-ready`,`is-over`)})}),n.addEventListener(`dragover`,e=>{e.preventDefault(),n.classList.add(`is-over`)}),n.addEventListener(`dragleave`,()=>{n.classList.remove(`is-over`)}),n.addEventListener(`drop`,e=>{e.preventDefault();let r=e.dataTransfer.getData(`text/plain`);n.classList.remove(`is-ready`,`is-over`),(r===`cooperate`||r===`betray`)&&t(r)}))}function Xt(e){let{rules:t,history:n,playerAvatar:r,opponentCharacter:i}=e,a=Array.from({length:n.maxRounds},(e,t)=>t+1);return`
    <div class="round-table" style="--round-count:${n.maxRounds}">
      <div class="round-head label-cell">라운드</div>
      ${a.map(e=>`<div class="round-head">${e}</div>`).join(``)}

      <div class="player-cell">
        <img src="${B(r.image)}" alt="${B(r.name)}" />
        <span>나</span>
      </div>
      ${a.map(e=>{let r=n.rounds[e-1];return`<div class="table-card-cell">${W(r?.playerAction,t)}</div>`}).join(``)}

      <div class="player-cell opponent-cell">
        ${L(i)}
      </div>
      ${a.map(e=>{let r=n.rounds[e-1];return`<div class="table-card-cell ${r?.opponentMistake?`mistake-cell`:``}">${W(r?.opponentAction,t)}</div>`}).join(``)}
    </div>
  `}function Zt(e){return`
    <button class="play-card cooperate" data-action="cooperate" data-drag-card="cooperate" draggable="true" type="button">
      <img src="${e.actions.cooperate.image}" alt="협력" draggable="false" />
      <strong>${e.uiText.cooperateButton}</strong>
      <span>${e.actions.cooperate.shortDescription}</span>
    </button>
    <button class="play-card betray" data-action="betray" data-drag-card="betray" draggable="true" type="button">
      <img src="${e.actions.betray.image}" alt="배신" draggable="false" />
      <strong>${e.uiText.betrayButton}</strong>
      <span>${e.actions.betray.shortDescription}</span>
    </button>
  `}function Qt(){return`
    <button class="secondary-button" data-action="select" type="button">설정으로</button>
    <button class="primary-button" data-action="result" type="button">결과 보기</button>
  `}function $t(e,t,n){return e.rounds.length===0?`첫 카드를 선택하세요. 협력할지, 배신할지 직접 고릅니다.`:t?n===`player`?`게임 종료. 당신이 ${e.playerTotal}:${e.opponentTotal}으로 이겼습니다.`:n===`opponent`?`게임 종료. 상대가 ${e.opponentTotal}:${e.playerTotal}으로 이겼습니다.`:`게임 종료. ${e.playerTotal}:${e.opponentTotal} 무승부입니다.`:e.rounds[e.rounds.length-1].message}function en(e,t,n){let r=t.autoSession;if(!r||!r.matches.length){e.innerHTML=`
      <main class="app-shell battle-shell">
        <section class="battle-header">
          <button class="text-button" data-action="back" type="button">← 설정으로</button>
          <div>
            <p class="eyebrow">자동 대결</p>
            <h1>대결이 없습니다</h1>
            <p>먼저 참가 캐릭터를 선택하세요.</p>
          </div>
        </section>
      </main>
    `,e.querySelector(`[data-action="back"]`).addEventListener(`click`,n.showSelect);return}let i=r.matches[r.currentIndex],a=D(i.history),o=r.matches.every(e=>D(e.history)),s=a?`${i.history.rounds.length} / ${i.history.maxRounds}`:`${i.history.rounds.length+1} / ${i.history.maxRounds}`;e.innerHTML=`
    <main class="app-shell battle-shell">
      <section class="battle-header">
        <button class="text-button" data-action="back" type="button">← 설정으로</button>
        <div>
          <p class="eyebrow">${an(r.type)} · ${r.currentIndex+1} / ${r.matches.length}경기 · ${s}</p>
          <h1>${B(i.player.name)} vs ${B(i.opponent.name)}</h1>
          <p>${r.applied?`이 대결은 전체 결과판에 반영되었습니다.`:`아직 전체 결과판에 반영되지 않은 대결입니다.`}</p>
        </div>
        <button class="secondary-button" data-action="finish-all" type="button">모든 결과 한번에 보기</button>
      </section>

      <section class="score-board auto-score-board">
        <div class="score-person opponent">
          ${L(i.player)}
          <strong>${i.history.playerTotal}</strong>
        </div>
        <div class="score-center">VS</div>
        <div class="score-person opponent">
          ${L(i.opponent)}
          <strong>${i.history.opponentTotal}</strong>
        </div>
      </section>

      <section class="round-table-wrap">
        ${tn(t,i)}
      </section>

      <section class="message-panel ${a?`finished`:``}">
        <p>${ln(i,a)}</p>
        <small>${un(r)}</small>
      </section>

      <section class="card-controls auto-controls">
        <button class="primary-button" data-action="next" type="button">${cn(r,i)}</button>
        <button class="secondary-button" data-action="skip" type="button" ${a?`disabled`:``}>한게임 넘기기</button>
        <button class="secondary-button" data-action="finish-all-bottom" type="button">모든 결과 한번에 보기</button>
        <button class="apply-button" data-action="apply" type="button" ${o&&!r.applied?``:`disabled`}>반영하기</button>
      </section>

      ${nn(r)}
    </main>
  `,e.querySelector(`[data-action="back"]`).addEventListener(`click`,n.showSelect),e.querySelector(`[data-action="next"]`).addEventListener(`click`,n.nextAutoStep),e.querySelector(`[data-action="skip"]`).addEventListener(`click`,n.skipAutoMatch),e.querySelector(`[data-action="finish-all"]`).addEventListener(`click`,n.finishAutoSession),e.querySelector(`[data-action="finish-all-bottom"]`).addEventListener(`click`,n.finishAutoSession),e.querySelector(`[data-action="apply"]`).addEventListener(`click`,n.applyAutoSession)}function tn(e,t){let{rules:n}=e,r=Array.from({length:t.history.maxRounds},(e,t)=>t+1);return`
    <div class="round-table" style="--round-count:${t.history.maxRounds}">
      <div class="round-head label-cell">라운드</div>
      ${r.map(e=>`<div class="round-head">${e}</div>`).join(``)}

      <div class="player-cell opponent-cell">
        ${L(t.player)}
      </div>
      ${r.map(e=>{let r=t.history.rounds[e-1];return`<div class="table-card-cell ${r?.playerMistake?`mistake-cell`:``}">${W(r?.playerAction,n)}</div>`}).join(``)}

      <div class="player-cell opponent-cell">
        ${L(t.opponent)}
      </div>
      ${r.map(e=>{let r=t.history.rounds[e-1];return`<div class="table-card-cell ${r?.opponentMistake?`mistake-cell`:``}">${W(r?.opponentAction,n)}</div>`}).join(``)}
    </div>
  `}function nn(e){return`
    <section class="result-card session-match-card">
      <div class="section-title compact-title">
        <h2>이번 대결 결과</h2>
        <p>${e.applied?`전체 결과판에 반영됨`:`반영하기 전까지는 임시 결과입니다.`} ${on(e)}</p>
      </div>
      <div class="match-list">
        ${e.matches.map((t,n)=>rn(t,n,e.currentIndex)).join(``)}
      </div>
    </section>
  `}function rn(e,t,n){let r=D(e.history),i=r?m(e.history):null,a=i===`player`?`${e.player.name} 승`:i===`opponent`?`${e.opponent.name} 승`:r?`무승부`:`${e.history.rounds.length}/${e.history.maxRounds} 진행`;return`
    <div class="match-row ${t===n?`is-current`:``}">
      <span>${B(e.player.name)}</span>
      <strong>${e.history.playerTotal} : ${e.history.opponentTotal}</strong>
      <span>${B(e.opponent.name)}</span>
      <em>${B(a)}</em>
    </div>
  `}function an(e){return e===`all_characters`?`캐릭터들끼리`:`캐릭터 vs 캐릭터`}function on(e){let t=e.matches.filter(e=>D(e.history));if(!t.length)return`아직 종합승 없음`;let n=new Map;t.forEach(e=>{sn(n,e.player.name,e.history.playerTotal),sn(n,e.opponent.name,e.history.opponentTotal)});let r=[...n.entries()].sort((e,t)=>t[1]-e[1]);return r.length?r.length>1&&r[0][1]===r[1][1]?`이번 대결 종합승: 공동 1위 ${r[0][1]}점`:`이번 대결 종합승: ${r[0][0]} ${r[0][1]}점`:`아직 종합승 없음`}function sn(e,t,n){e.set(t,(e.get(t)||0)+Number(n||0))}function cn(e,t){return D(t.history)?e.matches.some((t,n)=>n>e.currentIndex&&!D(t.history))?`다음 경기`:e.applied?`반영 완료`:`결과 확인 완료`:`다음`}function ln(e,t){if(!e.history.rounds.length)return`다음 버튼을 누르면 캐릭터가 한 라운드씩 카드를 냅니다.`;if(!t)return e.history.rounds[e.history.rounds.length-1].message;let n=m(e.history);return n===`player`?`${e.player.name}이 ${e.history.playerTotal}:${e.history.opponentTotal}으로 이겼습니다.`:n===`opponent`?`${e.opponent.name}이 ${e.history.opponentTotal}:${e.history.playerTotal}으로 이겼습니다.`:`${e.history.playerTotal}:${e.history.opponentTotal} 무승부입니다.`}function un(e){let t=e.matches.filter(e=>D(e.history)).length,n=e.matches.length,r=dn(e);return`${t}/${n}경기 완료 · 현재 경기 협력 ${r.cooperate}회 / 배신 ${r.betray}회`}function dn(e){let t=e.matches[e.currentIndex];if(!t)return{cooperate:0,betray:0};let n=p(t.history);return{cooperate:n.playerCooperate+n.opponentCooperate,betray:n.playerBetray+n.opponentBetray}}function fn(e,t,n){let r=t.lastMatch;if(!r){e.innerHTML=`
      <main class="app-shell result-shell">
        <section class="result-hero">
          <h1>결과가 없습니다</h1>
          <p>먼저 게임을 시작하세요.</p>
        </section>
        <section class="action-bar"><button class="primary-button" data-action="select" type="button">설정으로</button></section>
      </main>
    `,e.querySelector(`[data-action="select"]`).addEventListener(`click`,n.showSelect);return}if(r.type===`character_vs_character`){mn(e,t,n,r);return}pn(e,t,n,r)}function pn(e,t,n,r){let{history:i,opponent:a}=r,o=p(i),s=m(i),c=s===`player`?`win`:s===`opponent`?`lose`:`draw`;e.innerHTML=`
    <main class="app-shell result-shell">
      <section class="result-hero">
        <p class="eyebrow">나 vs 캐릭터 결과</p>
        <h1>${s===`player`?`승리`:s===`opponent`?`패배`:`무승부`}</h1>
        <p>${B(a.resultComment?.[c]||`게임이 끝났습니다.`)}</p>
        <small>이 결과는 전체 결과판에 반영되지 않았습니다.</small>
      </section>

      <section class="result-grid">
        <article class="result-card score-result">
          <h2>최종 점수</h2>
          <div class="big-score">
            <div>
              <img src="${B(r.playerAvatar.image)}" alt="${B(r.playerAvatar.name)}" />
              <span>나</span>
              <strong>${i.playerTotal}</strong>
            </div>
            <b>:</b>
            <div>
              ${L(a)}
              <strong>${i.opponentTotal}</strong>
            </div>
          </div>
        </article>

        <article class="result-card">
          <h2>상대 행동 방식</h2>
          <h3>${B(a.name)}</h3>
          <p>${B(a.strategyText)}</p>
          ${a.trait?`<p><b>특성</b> ${B(a.trait.name)} · ${B(a.trait.description||``)}</p>`:``}
          <dl class="strategy-info">
            <div><dt>강점</dt><dd>${B(a.strength||`-`)}</dd></div>
            <div><dt>약점</dt><dd>${B(a.weakness||`-`)}</dd></div>
          </dl>
        </article>

        ${G(`내 행동`,o.playerCooperate,o.playerBetray,o.playerCooperateRate,o.playerBetrayRate)}
        ${G(`상대 행동`,o.opponentCooperate,o.opponentBetray,o.opponentCooperateRate,o.opponentBetrayRate)}
      </section>

      ${hn(i,t.rules)}

      <section class="action-bar">
        <button class="secondary-button" data-action="select" type="button">설정으로</button>
        <button class="secondary-button" data-action="board" type="button">전체 결과판</button>
        <button class="secondary-button" data-action="download-log" type="button">LOG 다운로드</button>
        <button class="primary-button" data-action="replay" type="button">같은 상대 다시 하기</button>
      </section>
    </main>
  `,vn(e,n)}function mn(e,t,n,r){let{player:i,opponent:a,history:o}=r,s=p(o),c=m(o);e.innerHTML=`
    <main class="app-shell result-shell">
      <section class="result-hero">
        <p class="eyebrow">캐릭터 vs 캐릭터 결과</p>
        <h1>${B(c===`player`?`${i.name} 승리`:c===`opponent`?`${a.name} 승리`:`무승부`)}</h1>
        <p>이 결과는 전체 결과판에 반영되었습니다.</p>
      </section>

      <section class="result-grid">
        <article class="result-card score-result">
          <h2>최종 점수</h2>
          <div class="big-score">
            <div>
              ${L(i)}
              <strong>${o.playerTotal}</strong>
            </div>
            <b>:</b>
            <div>
              ${L(a)}
              <strong>${o.opponentTotal}</strong>
            </div>
          </div>
        </article>

        <article class="result-card">
          <h2>대결 정보</h2>
          <p>${B(i.name)}와 ${B(a.name)}가 ${o.maxRounds}라운드 동안 자동으로 카드를 냈습니다.</p>
          <p>캐릭터 실수 확률: ${Math.round(t.settings.mistakeRate*100)}%</p>
        </article>

        ${G(i.name,s.playerCooperate,s.playerBetray,s.playerCooperateRate,s.playerBetrayRate)}
        ${G(a.name,s.opponentCooperate,s.opponentBetray,s.opponentCooperateRate,s.opponentBetrayRate)}
      </section>

      ${hn(o,t.rules)}

      <section class="action-bar">
        <button class="secondary-button" data-action="select" type="button">설정으로</button>
        <button class="secondary-button" data-action="board" type="button">전체 결과판</button>
        <button class="primary-button" data-action="replay" type="button">다시 대결</button>
      </section>
    </main>
  `,vn(e,n)}function G(e,t,n,r,i){return`
    <article class="result-card">
      <h2>${B(e)}</h2>
      <div class="stat-bars">
        <div>
          <span>협력 ${t}회</span>
          <b style="width:${Math.round(r*100)}%"></b>
        </div>
        <div>
          <span>배신 ${n}회</span>
          <b style="width:${Math.round(i*100)}%"></b>
        </div>
      </div>
    </article>
  `}function hn(e,t){return`
    <section class="result-card round-log-card">
      <h2>라운드 기록</h2>
      <div class="round-log">
        ${e.rounds.map(e=>`
          <div class="round-log-row">
            <b>${e.round}</b>
            <span>${W(e.playerAction,t)} ${e.playerMistake?`<em>실수</em>`:``}</span>
            <span>${W(e.opponentAction,t)} ${e.opponentMistake?`<em>실수</em>`:``}</span>
            <strong>${gn(e)}</strong>
            ${e.traitEvents?.length?`<small class="trait-log-text">${B(e.traitEvents.map(e=>e.message).join(` / `))}</small>`:``}
          </div>
        `).join(``)}
      </div>
    </section>
  `}function gn(e){let t=`${e.playerScore} : ${e.opponentScore}`;if(!e.traitEvents?.length)return t;let n=Number(e.playerTraitScore||0),r=Number(e.opponentTraitScore||0);return`${t} (특성 ${_n(n)} / ${_n(r)})`}function _n(e){let t=Number(e)||0;return t>0?`+${t}`:`${t}`}function vn(e,t){e.querySelector(`[data-action="select"]`).addEventListener(`click`,t.showSelect),e.querySelector(`[data-action="board"]`).addEventListener(`click`,t.showTournament),e.querySelector(`[data-action="replay"]`).addEventListener(`click`,t.replay),e.querySelector(`[data-action="download-log"]`)?.addEventListener(`click`,t.downloadCurrentLog)}function yn(e,t,n){let r=Re(t.characters,t.records),i=r.find(e=>e.total>0),a=[...r].sort((e,t)=>t.cooperateRate-e.cooperateRate)[0],o=[...r].sort((e,t)=>t.wins-e.wins)[0];e.innerHTML=`
    <main class="app-shell tournament-shell">
      <section class="battle-header">
        <button class="text-button" data-action="back" type="button">← 설정으로</button>
        <div>
          <p class="eyebrow">전체 결과판</p>
          <h1>캐릭터 누적 결과</h1>
          <p>${i?`${i.character.name}이 현재 1위입니다.`:`아직 반영된 경기가 없습니다. 모든 기록은 0에서 시작합니다.`}</p>
        </div>
        <button class="secondary-button" data-action="reset" type="button">0으로 초기화</button>
      </section>

      <section class="ranking-summary-grid">
        ${K(`현재 1위`,i?i.character.name:`없음`,i?`${Math.round(i.total)}점 · ${i.wins}승`:`경기를 반영하면 표시됩니다.`)}
        ${K(`최다 승리`,o&&o.wins>0?o.character.name:`없음`,o&&o.wins>0?`${o.wins}승 ${o.draws}무 ${o.losses}패`:`아직 승리 기록이 없습니다.`)}
        ${K(`최고 협력률`,a&&a.actionTotal>0?a.character.name:`없음`,a&&a.actionTotal>0?`${Math.round(a.cooperateRate*100)}%`:`아직 카드 기록이 없습니다.`)}
      </section>

      <section class="tournament-table-wrap upgraded-board">
        <div class="ranking-card-list">
          ${r.map((e,t)=>bn(e,t)).join(``)}
        </div>
      </section>

      ${xn(t)}

      <section class="action-bar">
        <button class="secondary-button" data-action="back-bottom" type="button">설정으로</button>
      </section>
    </main>
  `,e.querySelector(`[data-action="back"]`).addEventListener(`click`,n.showSelect),e.querySelector(`[data-action="back-bottom"]`).addEventListener(`click`,n.showSelect),e.querySelector(`[data-action="reset"]`).addEventListener(`click`,n.resetRecords)}function K(e,t,n){return`
    <article class="ranking-summary-card">
      <span>${B(e)}</span>
      <strong>${B(t)}</strong>
      <small>${B(n)}</small>
    </article>
  `}function bn(e,t){let n=e.total>0||e.matches>0,r=e.actionTotal?Math.round(e.cooperateRate*100):0;return`
    <article class="ranking-card ${t===0&&n?`is-top`:``}">
      <div class="ranking-position">
        <b>${t+1}</b>
        <span>${t===0&&n?`현재 1위`:n?`참가`:`기록 없음`}</span>
      </div>
      <div class="ranking-profile">
        ${L(e.character)}
        <small>${B(e.character.strategyText)}</small>
      </div>
      <div class="ranking-numbers">
        <div><span>총점</span><strong>${Math.round(e.total)}</strong></div>
        <div><span>평균</span><strong>${e.average.toFixed(1)}</strong></div>
        <div><span>전적</span><strong>${e.matches}전 ${e.wins}승 ${e.draws}무 ${e.losses}패</strong></div>
        <div><span>협력률</span><strong>${r}%</strong></div>
      </div>
    </article>
  `}function xn(e){return e.lastAllMatches.length?`
    <section class="result-card">
      <div class="section-title compact-title">
        <h2>최근 반영된 대결</h2>
        <p>각 경기마다 누가 이겼는지 표시합니다.</p>
      </div>
      <div class="match-list result-match-list">
        ${e.lastAllMatches.map(e=>Sn(e)).join(``)}
      </div>
    </section>
  `:`
      <section class="result-card">
        <h2>최근 대결</h2>
        <p>아직 반영한 캐릭터 대결이 없습니다.</p>
      </section>
    `}function Sn(e){let t=m(e.history),n=t===`player`?`${e.player.name} 승`:t===`opponent`?`${e.opponent.name} 승`:`무승부`;return`
    <div class="match-row result-match-row ${t===`draw`?`is-draw`:``}">
      <span>${B(e.player.name)}</span>
      <strong>${e.history.playerTotal} : ${e.history.opponentTotal}</strong>
      <span>${B(e.opponent.name)}</span>
      <em>${B(n)}</em>
    </div>
  `}function Cn(e,t,n){let r=t.evolutionSession;if(!r){e.innerHTML=`
      <main class="app-shell tournament-shell">
        <section class="battle-header">
          <button class="text-button" data-action="back" type="button">← 설정으로</button>
          <div>
            <p class="eyebrow">100마리 생존전</p>
            <h1>진행 중인 생존전이 없습니다</h1>
            <p>참가 캐릭터를 선택하고 시작하세요.</p>
          </div>
        </section>
      </main>
    `,e.querySelector(`[data-action="back"]`).addEventListener(`click`,n.showSelect);return}let i=at(r),a=M(r),o=it(r),s=a.length<=1,c=r.lastResolutionMode===`total-score-tiebreak`?`총점 동점 해소`:`평균 순득점`,l=r.lastResolutionMode===`total-score-tiebreak`?`평균 순득점이 ${r.stagnationCount}세대 연속 같아 총 순득점이 높은 쪽을 늘리고 낮은 쪽을 줄였습니다.`:`기본적으로 평균 순득점이 전체 평균보다 높으면 10마리 늘고, 낮으면 10마리 줄어듭니다.`;e.innerHTML=`
    <main class="app-shell tournament-shell evolution-shell">
      <section class="battle-header">
        <button class="text-button" data-action="back" type="button">← 설정으로</button>
        <div>
          <p class="eyebrow">100마리 생존전 · ${r.generation}세대</p>
          <h1>${i?`${B(i.name)} 세대 우승`:`생존전 대기 중`}</h1>
          <p>종류별 100마리에서 시작합니다. 한 세대마다 개체들이 무작위로 대결하고, 기본은 평균 순득점으로 증감을 계산합니다. 여러 세대 연속 균형 상태가 이어지면 총 순득점 기준으로 동점을 해소합니다.</p>
        </div>
        <button class="secondary-button" data-action="reset-evolution" type="button">처음 상태로</button>
      </section>

      <section class="ranking-summary-grid">
        ${q(`현재 생존 종류`,`${a.length}종`,`${r.characters.length}종 중 ${a.length}종 생존`)}
        ${q(`이번 세대 종합승`,i?i.name:`아직 없음`,i?`이번 세대 판정 기준에서 가장 유리한 캐릭터입니다.`:`다음 세대를 진행하면 표시됩니다.`)}
        ${q(`이번 판정 기준`,c,l)}
      </section>

      <section class="evolution-controls result-card">
        <div>
          <h2>세대 진행</h2>
          <p>${s?`한 종류만 남았거나 더 이상 대결할 수 없습니다.`:`다음 세대를 누르면 현재 남은 개체 수 비율대로 무작위 대결을 진행합니다.`}</p>
        </div>
        <div class="action-bar small-gap">
          <button class="primary-button" data-action="next-generation" type="button" ${s?`disabled`:``}>다음 세대</button>
          <button class="secondary-button" data-action="ten-generation" type="button" ${s?`disabled`:``}>10세대 한번에</button>
        </div>
      </section>

      <section class="tournament-table-wrap upgraded-board">
        <div class="evolution-grid">
          ${o.map(e=>wn(e)).join(``)}
        </div>
      </section>

      ${En(r)}
    </main>
  `,e.querySelector(`[data-action="back"]`).addEventListener(`click`,n.showSelect),e.querySelector(`[data-action="reset-evolution"]`).addEventListener(`click`,n.resetEvolutionSession),e.querySelector(`[data-action="next-generation"]`).addEventListener(`click`,n.nextEvolutionGeneration),e.querySelector(`[data-action="ten-generation"]`).addEventListener(`click`,n.runTenEvolutionGenerations)}function q(e,t,n){return`
    <article class="ranking-summary-card">
      <span>${B(e)}</span>
      <strong>${B(t)}</strong>
      <small>${B(n)}</small>
    </article>
  `}function wn(e){let t=e.population>0?`생존`:`탈락`,n=e.delta>0?`+${e.delta}`:`${e.delta}`;return`
    <article class="evolution-card ${e.population<=0?`is-dead`:``}">
      <div class="evolution-character">
        ${L(e.character)}
        <strong>${e.population}마리</strong>
      </div>
      <div class="evolution-stats">
        <span>${t}</span>
        <span>이번 변화 ${n}</span>
        <span>${e.matches}회 참가 · ${e.wins}승 ${e.draws}무 ${e.losses}패</span>
        <span>평균 순득점 ${Tn(e.averageEarnedScore)}</span>
        <span>총 순득점 ${Math.round(e.earnedScore)}</span>
      </div>
    </article>
  `}function Tn(e){return Number(e||0).toFixed(1)}function En(e){return e.generationMatches.length?`
    <section class="result-card">
      <div class="section-title compact-title">
        <h2>이번 세대 대결 결과</h2>
        <p>${B(e.lastResolutionMode===`total-score-tiebreak`?`이번 세대는 평균 순득점이 같아 총 순득점과 현재 개체 수를 기준으로 동점을 해소했습니다.`:`아래는 이번 세대에서 진행된 대결 일부입니다. 기본 증감은 개별 승패가 아니라 캐릭터별 평균 순득점으로 계산됩니다.`)}</p>
      </div>
      <div class="match-list result-match-list">
        ${e.generationMatches.map(e=>Dn(e)).join(``)}
      </div>
    </section>
  `:`
      <section class="result-card">
        <h2>이번 세대 대결</h2>
        <p>아직 진행된 세대가 없습니다.</p>
      </section>
    `}function Dn(e){let t=m(e.history),n=t===`player`?`${e.player.name} 승`:t===`opponent`?`${e.opponent.name} 승`:`무승부`;return`
    <div class="match-row result-match-row ${t===`draw`?`is-draw`:``}">
      <span>${B(e.player.name)}</span>
      <strong>${e.history.playerTotal} : ${e.history.opponentTotal}</strong>
      <span>${B(e.opponent.name)}</span>
      <em>${B(n)}</em>
    </div>
  `}var J=document.querySelector(`#app`),Y={rules:null,baseCharacters:[],userCharacters:[],characters:[],playerAvatars:[],playerAvatar:null,opponentCharacter:null,leftCharacter:null,rightCharacter:null,selectedBattleCharacterIds:[],customCharacterPanelOpen:!1,rulePanelOpen:!1,customCharacterImageId:null,mode:`user_vs_character`,settings:{rounds:5,mistakeRate:0,traitsEnabled:!0},records:{},history:null,lastMatch:null,lastAllMatches:[],autoSession:null,evolutionSession:null,notice:``,scene:`select`},X={updateMode(e){Y.mode=e,Y.notice=``,Y.customCharacterPanelOpen=!1,Z()},updateSettings(e){Y.settings={...Y.settings,...e,rounds:$(e.rounds??Y.settings.rounds,1,200),mistakeRate:Fn(e.mistakeRate??Y.settings.mistakeRate),traitsEnabled:e.traitsEnabled??Y.settings.traitsEnabled}},openRulePanel(){Y.rulePanelOpen=!0,Y.notice=``,Z()},closeRulePanel(){Y.rulePanelOpen=!1,Z()},applyRuleSettings(e){Y.rules=Nn(Y.rules,e),Y.rulePanelOpen=!1,Y.notice=`점수 규칙을 변경했습니다. 새 게임부터 적용됩니다.`,Z()},selectPlayerAvatar(e){Y.playerAvatar=e,Z()},selectCustomCharacterAvatar(e){Y.customCharacterImageId=e},openCustomCharacterPanel(){Y.customCharacterPanelOpen=!0,Y.notice=``,Z()},closeCustomCharacterPanel(){Y.customCharacterPanelOpen=!1,Z()},addUserCharacter(e){let t=He(e,Y.playerAvatars);Y.userCharacters=[...Y.userCharacters,t],Ve(Y.userCharacters),An(),Y.leftCharacter=t,Y.selectedBattleCharacterIds=[...new Set([...Y.selectedBattleCharacterIds,t.id])],Y.customCharacterPanelOpen=!1,Y.notice=`${t.name} 캐릭터가 추가되었습니다.`,Z()},removeUserCharacter(e){let t=Y.userCharacters.find(t=>t.id===e);Y.userCharacters=Y.userCharacters.filter(t=>t.id!==e),Ve(Y.userCharacters),An(),Y.selectedBattleCharacterIds=Y.selectedBattleCharacterIds.filter(t=>t!==e),Y.leftCharacter?.id===e&&(Y.leftCharacter=Y.characters[0]),Y.rightCharacter?.id===e&&(Y.rightCharacter=Y.characters.find(e=>e.id!==Y.leftCharacter?.id)||Y.characters[0]),Y.opponentCharacter?.id===e&&(Y.opponentCharacter=Y.characters[0]),Y.notice=t?`${t.name} 캐릭터를 삭제했습니다.`:``,Z()},selectOpponent(e){Y.opponentCharacter=e,Z()},selectLeftCharacter(e){Y.leftCharacter=e,Z()},selectRightCharacter(e){Y.rightCharacter=e,Z()},toggleBattleCharacter(e){let t=new Set(Y.selectedBattleCharacterIds);t.has(e.id)?t.delete(e.id):t.add(e.id),Y.selectedBattleCharacterIds=[...t],Y.notice=``,Z()},startSelectedMode(e={}){if(X.updateSettings(e),Y.notice=``,Y.mode===`user_vs_character`){Y.history=d(Y.settings.rounds,Y.rules.initialScore),Y.lastMatch={type:`user_vs_character`,playerAvatar:Y.playerAvatar,opponent:Y.opponentCharacter,history:Y.history,reflected:!1,logSaved:!1,logEntry:null},Y.scene=`battle`,Z();return}if(Y.mode===`character_vs_character`){if(!Y.leftCharacter||!Y.rightCharacter){Y.notice=`대결할 캐릭터를 두 명 선택하세요.`,Z();return}if(Y.leftCharacter.id===Y.rightCharacter.id){Y.notice=`서로 다른 캐릭터를 선택하세요.`,Z();return}Y.autoSession=On(`character_vs_character`,[{player:Y.leftCharacter,opponent:Y.rightCharacter,history:d(Y.settings.rounds,Y.rules.initialScore)}]),Y.scene=`auto_battle`,Z();return}let t=Y.characters.filter(e=>Y.selectedBattleCharacterIds.includes(e.id));if(t.length<2){Y.notice=Y.mode===`evolution`?`100마리 생존전은 최소 2종류 이상 선택해야 합니다.`:`캐릭터들끼리 대결은 최소 2명을 선택해야 합니다.`,Z();return}if(Y.mode===`evolution`){Y.evolutionSession=tt(t,Y.settings.rounds,Y.settings.mistakeRate,Y.rules.initialScore,Y.settings.traitsEnabled),Y.scene=`evolution`,Z();return}Y.autoSession=On(`all_characters`,je(t,Y.settings.rounds,Y.rules.initialScore)),Y.scene=`auto_battle`,Z()},nextAutoStep(){let e=Y.autoSession;if(!e)return;let t=e.matches[e.currentIndex];if(t){if(D(t.history)){let t=kn(e,e.currentIndex+1);t!==-1&&(e.currentIndex=t),Z();return}Ae(t.history,t.player,t.opponent,Y.rules,{mistakeRate:e.mistakeRate,traitsEnabled:e.traitsEnabled}),Z()}},skipAutoMatch(){let e=Y.autoSession;if(!e)return;let t=e.matches[e.currentIndex];if(!t)return;E(t,Y.rules,{mistakeRate:e.mistakeRate,traitsEnabled:e.traitsEnabled});let n=kn(e,e.currentIndex+1);n!==-1&&(e.currentIndex=n),Z()},finishAutoSession(){let e=Y.autoSession;e&&(e.matches.forEach(t=>{E(t,Y.rules,{mistakeRate:e.mistakeRate,traitsEnabled:e.traitsEnabled})}),e.currentIndex=Math.max(0,e.matches.length-1),Z())},applyAutoSession(){let e=Y.autoSession;if(!(!e||e.applied)){if(e.matches.forEach(t=>{E(t,Y.rules,{mistakeRate:e.mistakeRate,traitsEnabled:e.traitsEnabled}),Le(Y.records,t.player,t.opponent,t.history)}),e.applied=!0,e.type===`character_vs_character`){let t=e.matches[0];Y.lastMatch={type:`character_vs_character`,player:t.player,opponent:t.opponent,history:t.history,reflected:!0},Y.lastAllMatches=[t]}else Y.lastAllMatches=e.matches;Y.scene=`tournament`,Z()}},nextEvolutionGeneration(){Y.evolutionSession&&(nt(Y.evolutionSession,Y.rules),Z())},runTenEvolutionGenerations(){Y.evolutionSession&&(rt(Y.evolutionSession,Y.rules,10),Z())},resetEvolutionSession(){Y.evolutionSession&&(Y.evolutionSession=tt(Y.evolutionSession.characters,Y.evolutionSession.rounds,Y.evolutionSession.mistakeRate,Y.rules.initialScore,Y.evolutionSession.traitsEnabled),Z())},showSelect(){Y.scene=`select`,Z()},showResult(){Y.scene=`result`,Z()},showTournament(){Y.scene=`tournament`,Z()},saveUserMatchLogIfNeeded(){let e=Y.lastMatch;if(!e||e.type!==`user_vs_character`||e.logSaved||!D(e.history))return;let t=yt(e,Y.rules,Y.settings);bt(t),e.logSaved=!0,e.logEntry=t,St(t)},downloadCurrentLog(){let e=Y.lastMatch;!e||e.type!==`user_vs_character`||(e.logEntry||(e.logEntry=yt(e,Y.rules,Y.settings),bt(e.logEntry),e.logSaved=!0),St(e.logEntry))},replay(){if(!Y.lastMatch){X.showSelect();return}if(Y.lastMatch.type===`user_vs_character`){Y.history=d(Y.settings.rounds,Y.rules.initialScore),Y.lastMatch={type:`user_vs_character`,playerAvatar:Y.playerAvatar,opponent:Y.opponentCharacter,history:Y.history,reflected:!1,logSaved:!1,logEntry:null},Y.scene=`battle`,Z();return}Y.mode=Y.lastMatch.type,X.startSelectedMode(Y.settings)},resetRecords(){Ie(Y.records),Y.lastAllMatches=[],Y.autoSession&&(Y.autoSession.applied=!1),Z()},rerender(){Z()}};function On(e,t){return{type:e,matches:t,currentIndex:0,rounds:Y.settings.rounds,mistakeRate:Y.settings.mistakeRate,traitsEnabled:Y.settings.traitsEnabled,applied:!1}}function kn(e,t=0){for(let n=t;n<e.matches.length;n+=1)if(!D(e.matches[n].history))return n;return-1}function An(){Y.characters=jn([...Y.baseCharacters,...Y.userCharacters]),Fe(Y.records,Y.characters)}function jn(e){let t=new Map;return e.forEach(e=>{e?.id&&t.set(e.id,e)}),[...t.values()]}function Z(){Y.scene===`battle`?Jt(J,Y,X):Y.scene===`auto_battle`?en(J,Y,X):Y.scene===`evolution`?Cn(J,Y,X):Y.scene===`result`?fn(J,Y,X):Y.scene===`tournament`?yn(J,Y,X):Nt(J,Y,X),Mn()}function Mn(){let e=document.createElement(`footer`);e.className=`site-footer`,e.innerHTML=`
    <div class="site-footer-inner">
      <p>협력카드게임 · 반복 신뢰 전략 웹게임</p>
      <a href="https://homepagerepair.shop/" target="_blank" rel="noopener noreferrer">홈페이지 제작</a>
    </div>
  `,J.appendChild(e)}function Nn(e,t){let n=$(t.get(`initialScore`),1,999),r=$(t.get(`cooperateScore`),-99,99),i=$(t.get(`betrayGain`),-99,99),a=$(t.get(`betrayedLoss`),-99,99),o=$(t.get(`bothBetrayScore`),-99,99);return{...e,initialScore:n,defeatScore:0,scores:[{player:`cooperate`,opponent:`cooperate`,playerScore:r,opponentScore:r,message:`서로 협력했습니다. 둘 다 ${Q(r)}점입니다.`},{player:`cooperate`,opponent:`betray`,playerScore:a,opponentScore:i,message:`왼쪽은 협력했지만 오른쪽은 배신했습니다. 왼쪽 ${Q(a)}점, 오른쪽 ${Q(i)}점입니다.`},{player:`betray`,opponent:`cooperate`,playerScore:i,opponentScore:a,message:`왼쪽은 배신했고 오른쪽은 협력했습니다. 왼쪽 ${Q(i)}점, 오른쪽 ${Q(a)}점입니다.`},{player:`betray`,opponent:`betray`,playerScore:o,opponentScore:o,message:o===0?`둘 다 배신했습니다. 점수 변화가 없습니다.`:`둘 다 배신했습니다. 둘 다 ${Q(o)}점입니다.`}]}}function Q(e){let t=Number(e)||0;return t>0?`+${t}`:`${t}`}async function Pn(){J.innerHTML=`<main class="loading">협력카드게임을 불러오는 중...</main>`;try{let e=await i();Y.rules=e.rules,Y.baseCharacters=jn(e.characters),Y.userCharacters=Be(),Y.playerAvatars=e.playerAvatars,Y.playerAvatar=e.playerAvatars[0],Y.customCharacterImageId=e.playerAvatars[0]?.id||null,Y.records=Pe([...Y.baseCharacters,...Y.userCharacters]),An(),Y.opponentCharacter=Y.characters.find(e=>e.id===`tit_for_tat`)||Y.characters[0],Y.leftCharacter=Y.characters[0],Y.rightCharacter=Y.characters[1]||Y.characters[0],Y.selectedBattleCharacterIds=Y.characters.slice(0,Math.min(4,Y.characters.length)).map(e=>e.id),Y.settings.rounds=e.rules.defaultRounds||5,Ie(Y.records),Z()}catch(e){console.error(e),J.innerHTML=`
      <main class="loading error-box">
        <h1>로드 실패</h1>
        <p>${e.message}</p>
      </main>
    `}}function $(e,t,n){let r=Number.parseInt(e,10);return Number.isNaN(r)?t:Math.max(t,Math.min(n,r))}function Fn(e){let t=Number(e);return Number.isNaN(t)?0:Math.max(0,Math.min(100,t))/100}Pn();