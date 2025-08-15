
type Props = { totalArticles: number; totalViews: number; totalAchievements: number; labels: any; };
export default function Stats({ totalArticles, totalViews, totalAchievements, labels }: Props) {
  return (
    <div className="grid">
      <div className="stat"><div>{labels.home.totalArticles}</div><h2>{totalArticles}</h2></div>
      <div className="stat"><div>{labels.home.totalViews}</div><h2>{totalViews}</h2></div>
      <div className="stat"><div>{labels.home.totalAchievements}</div><h2>{totalAchievements}</h2></div>
    </div>
  );
}
