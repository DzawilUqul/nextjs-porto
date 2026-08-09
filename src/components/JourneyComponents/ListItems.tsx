import ProjectItem from "./ProjectItem";

interface ListItemType {
  title: string;
  description: string;
  images?: string[];
}

interface ListItemProps {
  lists: ListItemType[] | undefined;
}

export default function ListItems({ lists }: ListItemProps) {
  return (
    <div>
      {/* Section Title */}
      <ul className="list-disc ml-5">
        {lists && lists.map((list, index: number) => (
          <li key={index}>
            <ProjectItem
              title={list.title}
              description={list.description}
              images={list.images || []} // Provide a default value of an empty array if images is undefined
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
