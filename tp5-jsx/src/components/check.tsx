type CheckProps = {
  checked: boolean
}

function Check({ checked }: CheckProps) {
  return (
    <div>
      <input type="checkbox" checked={checked} readOnly />
      {checked ? " je suis cochée !" : " j’aimerais être cochée…"}
    </div>
  )
}

export default Check