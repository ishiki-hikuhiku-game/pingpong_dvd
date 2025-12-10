function changeProjectile () {
    changeProjectileWithParameter(randint(0, 12))
}
function changeProjectileWithParameter (数値: number) {
    if (数値 == 0) {
        projectile.setImage(assets.image`dvd0`)
    }
    if (数値 == 1) {
        projectile.setImage(assets.image`dvd1`)
    }
    if (数値 == 2) {
        projectile.setImage(assets.image`dvd2`)
    }
    if (数値 == 3) {
        projectile.setImage(assets.image`dvd3`)
    }
    if (数値 == 4) {
        projectile.setImage(assets.image`dvd4`)
    }
    if (数値 == 5) {
        projectile.setImage(assets.image`dvd5`)
    }
    if (数値 == 6) {
        projectile.setImage(assets.image`dvd6`)
    }
    if (数値 == 7) {
        projectile.setImage(assets.image`dvd7`)
    }
    if (数値 == 8) {
        projectile.setImage(assets.image`dvd8`)
    }
    if (数値 == 9) {
        projectile.setImage(assets.image`dvd9`)
    }
    if (数値 == 10) {
        projectile.setImage(assets.image`dvd10`)
    }
    if (数値 == 11) {
        projectile.setImage(assets.image`dvd11`)
    }
    if (数値 == 12) {
        projectile.setImage(assets.image`dvd12`)
    }
}
let projectile: Sprite = null
let mySprite = sprites.create(assets.image`bar`, SpriteKind.Player)
mySprite.setPosition(10, 60)
projectile = sprites.create(assets.image`dvd0`, SpriteKind.Projectile)
projectile.setPosition(20, 60)
projectile.setBounceOnWall(true)
let enemySprite = sprites.create(assets.image`bar`, SpriteKind.Enemy)
enemySprite.setPosition(150, 60)
game.onUpdate(function () {
    if (mySprite.y > 0 && controller.dy() < 0) {
        mySprite.y += controller.dy()
        if (projectile.vx == 0) {
            projectile.y += controller.dy()
        }
    }
    if (mySprite.y < 120 && controller.dy() > 0) {
        mySprite.y += controller.dy()
        if (projectile.vx == 0) {
            projectile.y += controller.dy()
        }
    }
    if (projectile.x <= 16) {
        game.setGameOverMessage(false, "LOSE")
        game.gameOver(false)
    }
    if (projectile.x >= 144) {
        game.setGameOverMessage(true, "WIN")
        game.gameOver(true)
    }
    if (projectile.x > 80) {
        if (enemySprite.y < projectile.y) {
            enemySprite.y += 2
        }
        if (enemySprite.y > projectile.y) {
            enemySprite.y += -2
        }
    }
    if (projectile.vx == 0 && controller.A.isPressed()) {
        projectile.setVelocity(50, 11 * controller.dy())
    }
    if (Math.abs(projectile.x - mySprite.x) < 10 && Math.abs(projectile.y - mySprite.y) < 22) {
        if (projectile.vx < 0) {
            projectile.vx = -1 * projectile.vx
            projectile.vy += 3 * controller.dy()
            if (controller.A.isPressed()) {
                projectile.vx += 10
            }
            if (controller.B.isPressed() && projectile.vx > 20) {
                projectile.vx += -10
            }
            changeProjectile()
        }
    }
    if (Math.abs(projectile.x - enemySprite.x) < 10 && Math.abs(projectile.y - enemySprite.y) < 22) {
        if (projectile.vx > 0) {
            projectile.vx = -1 * projectile.vx
            mySprite.vy += projectile.y - enemySprite.y
            changeProjectile()
        }
    }
    if (projectile.y < 10 && projectile.vy > 0) {
        changeProjectile()
    }
    if (projectile.y > 110 && projectile.vy < 0) {
        changeProjectile()
    }
})
