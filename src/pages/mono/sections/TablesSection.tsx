import { useState, type ReactNode } from "react";
import {
  DataTable,
  type ColumnDef,
  type SortState,
} from "@/components/Tables/DataTable";
import { Pagination } from "@/components/Pagination";
import { BaseBadge, type BadgeVariant } from "@/components/BaseBadge";
import { BaseChip } from "@/components/BaseChip";
import { FallbackDisplay } from "@/components/FallbackDisplay";
import { Button } from "@/components/Buttons/Button";
import { Toast } from "@/components/Toast";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Group, Section, Specimen } from "../components/Section";

type Site = {
  id: string;
  name: string;
  type: string;
  cost: number;
  emissions: number;
  status: { text: string; variant: BadgeVariant };
  updated: string;
};

const SITES: Site[] = [
  {
    id: "s1",
    name: "Rayong Plant",
    type: "Factory",
    cost: 4_812_300,
    emissions: 1_204.6,
    status: { text: "On track", variant: "success" },
    updated: "2026-10-15",
  },
  {
    id: "s2",
    name: "Bangkok HQ",
    type: "Office",
    cost: 912_450,
    emissions: 88.2,
    status: { text: "On track", variant: "success" },
    updated: "2026-10-14",
  },
  {
    id: "s3",
    name: "Chonburi Warehouse · Cold storage line 3 · Compressor B",
    type: "Warehouse",
    cost: 2_140_900,
    emissions: 512.9,
    status: { text: "Needs input", variant: "warning" },
    updated: "2026-10-12",
  },
  {
    id: "s4",
    name: "Ayutthaya Campus",
    type: "Campus",
    cost: 1_388_000,
    emissions: 301.4,
    status: { text: "Over budget", variant: "error" },
    updated: "2026-10-09",
  },
  {
    id: "s5",
    name: "Chiang Mai Branch",
    type: "Branch",
    cost: 204_770,
    emissions: 21.7,
    status: { text: "Draft", variant: "default" },
    updated: "2026-10-01",
  },
];

const num = (n: number, digits = 0) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const TYPE_ICON: Record<string, IconEnum> = {
  Factory: "factory",
  Office: "office",
  Warehouse: "warehouse",
  Campus: "campus",
  Branch: "branch-store",
};

const COLUMNS: ColumnDef<Site>[] = [
  {
    key: "name",
    header: "Site",
    icon: "sites",
    sortable: true,
    render: (v) => (
      <span className="block truncate text-neutral-900">{String(v)}</span>
    ),
  },
  {
    key: "type",
    header: "Type",
    width: "w-[140px]",
    render: (v) => (
      <BaseChip
        theme="default"
        icon={TYPE_ICON[String(v)] ?? "sites"}
        text={String(v)}
      />
    ),
  },
  {
    key: "cost",
    header: "Cost (THB)",
    width: "w-[140px]",
    align: "right",
    sortable: true,
    render: (v) => (
      <span className="font-mono tabular-nums">{num(Number(v))}</span>
    ),
  },
  {
    key: "emissions",
    header: "tCO₂e",
    width: "w-[110px]",
    align: "right",
    sortable: true,
    render: (v) => (
      <span className="font-mono tabular-nums">{num(Number(v), 1)}</span>
    ),
  },
  {
    key: "status",
    header: "Status",
    width: "w-[130px]",
    render: (_, row) => (
      <BaseBadge variant={row.status.variant} text={row.status.text} />
    ),
  },
  {
    key: "updated",
    header: "Updated",
    width: "w-[120px]",
    sortable: true,
    render: (v) => (
      <span className="font-mono text-xs text-neutral-500">{String(v)}</span>
    ),
  },
];

const Frame = ({ children }: { children: ReactNode }) => (
  <div className="w-full overflow-x-auto border border-neutral-200 bg-white">
    <div className="min-w-[760px]">{children}</div>
  </div>
);

export const TablesSection = () => {
  const [sort, setSort] = useState<SortState>({
    key: "cost",
    direction: "desc",
  });
  const [selected, setSelected] = useState<string[]>(["s3"]);
  const [shown, setShown] = useState(25);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setShown((n) => n + 25);
      setLoadingMore(false);
    }, 900);
  };

  return (
    <Section
      id="tables"
      title="DataTable · Pagination"
      props="columns (icon, width, sortable, align, render) · sortState · selectedIds · rowActions · contextMenu · loading · emptyState · showCheckbox · onRowClick"
    >
      <Group
        title="Full: sortable · selection (tri-state) · rowActions (⋯ + right-click) · row click · align right"
        className="w-full"
      >
        <Frame>
          <DataTable
            columns={COLUMNS}
            data={SITES}
            keyExtractor={(r) => r.id}
            sortState={sort}
            onSort={setSort}
            selectedIds={selected}
            onSelectionChange={setSelected}
            onRowClick={(r) => Toast({ title: `Open ${r.name}`, type: "info" })}
            rowActions={(r) => [
              {
                label: "View details",
                icon: "description",
                onSelect: () =>
                  Toast({ title: `View ${r.name}`, type: "info" }),
              },
              {
                label: "Edit",
                icon: "pencil",
                onSelect: () =>
                  Toast({ title: `Edit ${r.name}`, type: "info" }),
              },
              { type: "separator" },
              {
                label: "Delete",
                icon: "delete",
                danger: true,
                onSelect: () =>
                  Toast({ title: `Delete ${r.name}`, type: "error" }),
              },
            ]}
          />
          <Pagination
            shown={SITES.length}
            hasMore={false}
            onLoadMore={() => {}}
          />
        </Frame>
        <p className="text-xs text-neutral-500">
          {selected.length} selected · sort:{" "}
          {sort ? `${sort.key} ${sort.direction}` : "none"}
        </p>
      </Group>

      <Group
        title="Read-only: showCheckbox={false}, no sort"
        className="w-full"
      >
        <Frame>
          <DataTable
            columns={COLUMNS.map((c) => ({ ...c, sortable: false }))}
            data={SITES.slice(0, 3)}
            keyExtractor={(r) => r.id}
            showCheckbox={false}
            rowCursor="default"
          />
        </Frame>
      </Group>

      <Group title="Empty: emptyState = FallbackDisplay" className="w-full">
        <Frame>
          <DataTable
            columns={COLUMNS}
            data={[]}
            keyExtractor={(r: Site) => r.id}
            emptyState={
              <FallbackDisplay
                icon="sites"
                header="No sites yet"
                description="Add a site to start tracking its cost and emissions."
                align="center"
              >
                <Button leftIcon="add" variant="tertiary">
                  Create site
                </Button>
              </FallbackDisplay>
            }
          />
        </Frame>
      </Group>

      <Group title="Empty: default" className="w-full">
        <Frame>
          <DataTable
            columns={COLUMNS}
            data={[]}
            keyExtractor={(r: Site) => r.id}
            showCheckbox={false}
          />
        </Frame>
      </Group>

      <Group title="loading (skeleton rows)" className="w-full">
        <Frame>
          <DataTable
            columns={COLUMNS}
            data={[]}
            keyExtractor={(r: Site) => r.id}
            showCheckbox={false}
            rowActions={() => []}
            loading
          />
        </Frame>
      </Group>

      <Group title="Pagination">
        <Specimen label="hasMore · interactive" className="w-96">
          <div className="w-full border border-neutral-200 bg-white">
            <Pagination
              shown={shown}
              hasMore
              loading={loadingMore}
              onLoadMore={loadMore}
            />
          </div>
        </Specimen>
        <Specimen label="loading" className="w-96">
          <div className="w-full border border-neutral-200 bg-white">
            <Pagination shown={50} hasMore loading onLoadMore={() => {}} />
          </div>
        </Specimen>
        <Specimen label="end of list" className="w-96">
          <div className="w-full border border-neutral-200 bg-white">
            <Pagination shown={73} hasMore={false} onLoadMore={() => {}} />
          </div>
        </Specimen>
      </Group>
    </Section>
  );
};
