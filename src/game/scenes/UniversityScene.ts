import Phaser from "phaser";

export class UniversityScene extends Phaser.Scene {
  private sprite?: Phaser.GameObjects.Container;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private bob = 0;
  private facing = 1;
  private working = false;

  constructor() {
    super("UniversityScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("rgba(0,0,0,0)");
    this.sprite = this.add.container(210, 168);
    this.drawPlaceholder(this.sprite);
    this.cursors = this.input.keyboard?.createCursorKeys();
    this.working = Boolean(this.registry.get("working"));
  }

  setWorking(working: boolean) {
    this.working = working;
  }

  update(_time: number, delta: number) {
    if (!this.sprite) return;

    this.working = Boolean(this.registry.get("working"));
    this.bob += delta / 220;
    const idleOffset = Math.sin(this.bob) * (this.working ? 2.4 : 1.2);
    this.sprite.y = 168 + idleOffset;

    const speed = this.working ? 0.12 : 0.08;
    if (this.cursors?.left.isDown) {
      this.sprite.x = Math.max(28, this.sprite.x - speed * delta);
      this.facing = -1;
    } else if (this.cursors?.right.isDown) {
      this.sprite.x = Math.min(392, this.sprite.x + speed * delta);
      this.facing = 1;
    }
    this.sprite.setScale(this.facing, 1);

    const body = this.sprite.getByName("body") as Phaser.GameObjects.Rectangle | null;
    if (body) {
      body.setFillStyle(this.working ? 0xf5d76e : 0x5b6cff);
    }
  }

  private drawPlaceholder(container: Phaser.GameObjects.Container) {
    const shadow = this.add.ellipse(0, 14, 18, 6, 0x000000, 0.35);
    const body = this.add.rectangle(0, 2, 10, 14, 0x5b6cff).setName("body");
    const head = this.add.rectangle(0, -10, 10, 8, 0xe8c39a);
    const hair = this.add.rectangle(0, -15, 12, 5, 0x2a2118);
    container.add([shadow, body, head, hair]);
  }
}
