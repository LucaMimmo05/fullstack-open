const Content = ({content}) => {
  return (
    <>
      {content.map(c => (
        <p>{c.part} {c.exercise}</p>
      ))}
    </>
  )
}

export default Content
