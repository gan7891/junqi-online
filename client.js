const socket = io();
let username = "";
let currentRoom = "";

function tip(id, text){
  document.getElementById(id).innerText = text;
}

// 注册
function reg(){
  const u = document.getElementById('userInput').value;
  const p = document.getElementById('passInput').value;
  socket.emit('register', u, p, (res)=>{
    tip('loginTip', res.msg);
    if(res.ok){
      username = u;
      showHall();
    }
  })
}

// 登录
function login(){
  const u = document.getElementById('userInput').value;
  const p = document.getElementById('passInput').value;
  socket.emit('login', u, p, (res)=>{
    tip('loginTip', res.msg);
    if(res.ok){
      username = u;
      showHall();
    }
  })
}

function showHall(){
  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('hallBox').style.display = 'block';
  document.getElementById('gameBox').style.display = 'none';
  document.getElementById('uname').innerText = username;
}

// 创建房间
function createRoom(){
  const rn = document.getElementById('roomNameInput').value;
  socket.emit('createRoom', rn, (res)=>{
    alert(res.msg);
    if(res.ok){
      joinRoomByName(rn);
    }
  })
}

// 加入房间
function joinRoom(){
  const rn = document.getElementById('roomNameInput').value;
  joinRoomByName(rn);
}

function joinRoomByName(room){
  socket.emit('joinRoom', room, (res)=>{
    alert(res.msg);
    if(res.ok){
      currentRoom = room;
      showGame();
    }
  })
}

function showGame(){
  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('hallBox').style.display = 'none';
  document.getElementById('gameBox').style.display = 'block';
  document.getElementById('curRoom').innerText = currentRoom;
  initBoard();
}

// 简单棋盘初始化
function initBoard(){
  const bd = document.getElementById('board');
  bd.innerHTML = '';
  for(let i=0;i<100;i++){
    const div = document.createElement('div');
    div.className = 'cell';
    bd.appendChild(div);
  }
}

// 聊天
function sendChat(){
  const txt = document.getElementById('chatInput').value.trim();
  if(!txt) return;
  socket.emit('chat', currentRoom, txt);
  document.getElementById('chatInput').value = '';
}

socket.on('chatMsg', (m)=>{
  const area = document.getElementById('chatArea');
  area.innerHTML += `【${m.user}】：${m.text}\n`;
  area.scrollTop = area.scrollHeight;
})

socket.on('roomInfo', (info)=>{
  document.getElementById('playersList').innerText =
    '房间玩家：' + info.players.join('、');
})
