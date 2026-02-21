import Phaser from 'phaser';

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  width: 800,
  height: 480,
  backgroundColor: '#182033',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 500 },
      debug: false,
    },
  },
  scene: { preload, create, update },
};

const game = new Phaser.Game(config);

let player;
let cursors;
let platforms;

function preload() {}

function create() {
  const title = this.add.text(20, 20, 'platoflame: first scene', {
    fontFamily: 'Arial',
    fontSize: '28px',
    color: '#f2f5ff',
  });
  title.setDepth(2);

  platforms = this.physics.add.staticGroup();

  const ground = this.add.rectangle(400, 450, 760, 40, 0x4d5f87);
  this.physics.add.existing(ground, true);
  platforms.add(ground);

  const ledge = this.add.rectangle(550, 320, 220, 30, 0x4d5f87);
  this.physics.add.existing(ledge, true);
  platforms.add(ledge);

  player = this.add.rectangle(120, 120, 40, 40, 0xffb84d);
  this.physics.add.existing(player);
  player.body.setCollideWorldBounds(true);
  player.body.setBounce(0.1);

  this.physics.add.collider(player, platforms);

  cursors = this.input.keyboard.createCursorKeys();
}

function update() {
  const speed = 220;

  if (cursors.left.isDown) {
    player.body.setVelocityX(-speed);
  } else if (cursors.right.isDown) {
    player.body.setVelocityX(speed);
  } else {
    player.body.setVelocityX(0);
  }

  if (cursors.up.isDown && player.body.blocked.down) {
    player.body.setVelocityY(-350);
  }
}
