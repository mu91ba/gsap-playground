gsap.to(".card",{
  opacity: 1,
  scale: 1.1,
  duration: 3,
  ease: "power1.inOut",
  onComplete:() => {
    gsap.to('.card',{
      yPercent: 10,
      yoyo: true,
      repeat: -1,
      duration: 0.3,
      ease: "power1.inOut"
    }
    )
  }
});
