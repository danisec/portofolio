import CommandIcon from '@/components/atoms/svg/Command';
import Section from '@/components/molecules/Section';
import stackGroups from '@/data/stack';

function Stack() {
  return (
    <Section id="stack" title="Stack" Icon={CommandIcon}>
      <ul className="grid gap-6 md:grid-cols-2">
        {stackGroups.map((group) => (
          <li key={group.name} className="card-surface p-4 sm:p-5">
            <h3 className="font-semibold">{group.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
              {group.tools.map(({ name, Icon }) => (
                <li key={name} className="flex items-center gap-2 text-sm">
                  <span aria-hidden="true">
                    <Icon $className="size-6" />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Stack;
