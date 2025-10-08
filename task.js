const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')
canvas.width = window.innerWidth
canvas.height =innerheight

const gravity=0.5
class Player {
    constructor(){
        this.position = {
            x:100,
            y: 100
        }
        this.velocuty = {
            x:0,
            y:1
        }
        this.width = 100
        this.height= 100
    }

    draw(){
        c.fillStyle = 'red'
        c.fillRect(this.position.x,this.position.y,this.width,this.height)
    }

    update(){
        this.draw()
        this.position.y  +=this.velocity.y
         
        if(this.position.y+this.height+this.velocity.y<=canvas.height)
            this.velocity.y+= this.gravity
        else this.velocity.y=0
    }


    }
    class Platform{
        constructor({x,y}){
            this.position={
                x,
                y:y
            }
            this.width=200
            this.height=20

        }
        draw(){
            c.fillStyle='blue'
            c.fillRect(this.position.x,this.position.y,this.width,this.height)
        }
    }

  
  const player = new Player()
  const platforms=[new Platform({x:200,y:400}),new Platform({x:300,y:500})]

  const keys = {
    right:{
        pressed:false
    },
    left:{
        pressed:false
    }
  }

  let scrollOffSet = 0


  function animate(){
    requestAnimationFrame(animate)
    c.clearReact(0,0,canvas.width,canvas.height)
  
  player.update()
  platforms.forEach(platform=>{
    platform.draw()
  })

  if(keys.right.pressed && player.position.x<400){
    player.velocity.x=5
}
  else if(keys.left.pressed && player.position.x>100){
    player.velocity.x=-5
    }else {player.velocity.x=0
  }

  if(keys.right.pressed){
    scrollOffSet +=5
    platforms.forEach((platform)=>{
        platform.position.x-=5
    })
  }else if (keys.left.pressed){
    scrollOffSet -=5
     platforms.forEach((platform)=>{
        platform.position.x+=5

  })
}

}
console.log(scrollOffSet)

platforms.forEach((platform)=>{
    if(player.position.y+player.height<=platform.position.y && 
        player.position.y +player.height+player.velocity.y >= platform.position.y &&
        player.position.x +player.width>=platform.position.x &&
        player.position.x <= platform.position.x + platform.width

      ){
        player.velocity.y=0
      }
})

   if(scrollOffSet>2000){
    console.log('you win')
   }



animate()
window.addEventListener('keydown',({keyCode})=>{
    console.log('keyCode')
        switch(keyCode){
            case 65:
              console.log('left')
              keys.left.pressed=true
              break
            case 83:
               console.log('down')
               break
            case 68:
               console.log('right')
               keys.left.pressed=true
               break
            case 87:
               console.log('up')
               player.velocity-=20
               break
            
        }
    })