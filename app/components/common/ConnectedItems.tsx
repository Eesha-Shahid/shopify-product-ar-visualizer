import { useCallback, useEffect, useRef, useState } from "react";
import { capitalize, getToneForLabel } from "app/utils";
import {
  CustomEmptyState,
  CustomInlineError,
  CustomTextfield,
  Typography,
} from "..";
import { ConnectedItemsProps, ConnectedItemsState, ItemProps } from "./types";
import { Tone } from "app/models";

function ConnectedItems<T extends ItemProps>(props: ConnectedItemsProps<T>) {
  const modalRef = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<ConnectedItemsState<ItemProps>>({
    emptyPlaceholder: {
      items: undefined,
      connectedItems: undefined,
    },
    query: {
      items: "",
      placeholder: `Search ${capitalize(props.resourceName.plural)}`,
    },
    items: {
      selected: [],
      filteredConnected: [],
      filtered: [],
    },
  });

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof ConnectedItemsState<ItemProps>) => {
      setState((prev) => ({
        ...prev,
        [fieldName]: value as any,
      }));
    },
    [],
  );

  useEffect(() => {
    modalRef.current = document.getElementById(
      `connect-modal-${props.id}`,
    ) as any;
  }, []);

  const openModal = useCallback(() => {
    (modalRef.current as any)?.showOverlay?.();
  }, []);

  const closeModal = useCallback(() => {
    (modalRef.current as any)?.hideOverlay?.();
  }, []);

  useEffect(() => {
    const shouldShowEmpty =
      !!props.connectedItems &&
      props.connectedItems.length === 0 &&
      props.emptyPlaceholder?.isVisible;

    setState((prev) => ({
      ...prev,
      emptyPlaceholder: {
        ...prev.emptyPlaceholder,
        connectedItems: shouldShowEmpty ? (
          <CustomEmptyState
            keyword={capitalize(props.resourceName.plural)}
            message={props.emptyPlaceholder?.message}
          />
        ) : null,
      },
    }));
  }, [props.connectedItems, props.emptyPlaceholder?.isVisible]);

  useEffect(() => {
    const items = props.items ?? [];
    const isEmpty = items.length === 0;
    const filtered = items.filter((item) =>
      item.title.toLowerCase().includes(state.query.items.toLowerCase()),
    );

    setState((prev) => ({
      ...prev,
      emptyPlaceholder: {
        ...prev.emptyPlaceholder,
        items: isEmpty ? (
          <CustomEmptyState keyword={capitalize(props.resourceName.plural)} />
        ) : null,
      },
      items: {
        ...prev.items,
        filtered: filtered,
      },
    }));
  }, [props.items, state.query.items]);

  return (
    <s-stack rowGap="small">
      <s-section padding="base">
        <s-stack gap="small" paddingInline="base" paddingBlockStart="base">
          <Typography
            type="heading"
            size="base"
            text={
              props.title ??
              `Connected ${capitalize(props.resourceName.plural)}`
            }
            style={{ marginBottom: "8px" }}
          />
          <s-grid alignItems="center">
            <s-grid
              gridTemplateColumns="1fr auto"
              gap="small-200"
              alignItems="center"
            >
              {/* Wrapper: handle click/tap without giving focus to the input */}
              <div
                onMouseDown={(e) => {
                  if (e.button !== 0) return; // only left-click
                  e.preventDefault(); // prevent input focus

                  openModal();
                }}
              >
                <CustomTextfield
                  icon="search"
                  placeholder={state.query.placeholder}
                  currentValue=""
                />
              </div>
              <s-button variant="secondary" onClick={openModal}>
                Browse
              </s-button>
            </s-grid>
          </s-grid>
          {state.emptyPlaceholder.connectedItems ?? (
            <s-stack>
              {props.connectedItems.map((item, index) => (
                <s-clickable
                  key={index}
                  borderStyle="solid none none none"
                  border="base"
                  paddingInline="base"
                  paddingBlock="small"
                >
                  <s-grid
                    gridTemplateColumns="1fr auto"
                    gap="base"
                    alignItems="center"
                  >
                    <s-stack direction="inline" gap="small" alignItems="center">
                      <s-text>{index + 1}.</s-text>
                      <s-thumbnail
                        alt={`Thumbnail for ${item.title}`}
                        src={item.url ?? "/image-placeholder.jpeg"}
                      ></s-thumbnail>
                      <s-heading>{item.title}</s-heading>
                      {item.status && (
                        <s-badge
                          tone={
                            (getToneForLabel(item.status as string) as Tone) ??
                            "info"
                          }
                        >
                          {capitalize(item.status as string)}
                        </s-badge>
                      )}
                    </s-stack>
                    <s-button
                      icon="x"
                      variant="tertiary"
                      accessibilityLabel={`Actions for ${item.title}`}
                      onClick={() => props.action.onRemove(Number(item.id))}
                    />
                  </s-grid>
                </s-clickable>
              ))}
            </s-stack>
          )}
        </s-stack>
      </s-section>
      <CustomInlineError error={props.error} />
      <s-modal
        id={`connect-modal-${props.id}`}
        heading={
          props.title ?? `Connect ${capitalize(props.resourceName.plural)}`
        }
        onShow={() => {
          setState((prev) => ({
            ...prev,
            items: {
              ...prev.items,
              selected: props.connectedItems,
            },
          }));
        }}
      >
        <s-stack gap="small-200">
          <CustomTextfield
            icon="search"
            placeholder={state.query.placeholder}
            currentValue={state.query.items}
            onInput={(value: string) =>
              setState((prev) => ({
                ...prev,
                query: {
                  ...prev.query,
                  items: value,
                },
              }))
            }
          />
          {state.emptyPlaceholder.items ?? (
            <s-stack>
              {state.items.filtered.map((item, index) => (
                <>
                  <s-clickable
                    key={index}
                    disabled={item.disabled}
                    borderStyle="solid none none none"
                    border="base"
                    paddingInline="base"
                    paddingBlock="small"
                    onClick={() => {
                      const checked =
                        state.items.selected.find(
                          (selectedItem) => selectedItem.id === item.id,
                        ) !== undefined;
                      setState((prev) => {
                        const selected = prev.items.selected ?? [];
                        return {
                          ...prev,
                          items: {
                            ...prev.items,
                            selected: !checked
                              ? [...selected, item]
                              : selected.filter((i) => i.id !== item.id),
                          },
                        };
                      });
                    }}
                  >
                    <s-grid
                      gridTemplateColumns="1fr auto"
                      gap="base"
                      alignItems="center"
                    >
                      <s-stack
                        direction="inline"
                        gap="small"
                        alignItems="center"
                      >
                        <s-checkbox
                          disabled={item.disabled}
                          checked={
                            state.items.selected.find(
                              (selectedItem) => selectedItem.id === item.id,
                            ) !== undefined
                          }
                          onInput={(e) => {
                            e.stopPropagation();

                            const checked = e.currentTarget.checked;
                            setState((prev) => {
                              const selected = prev.items.selected ?? [];
                              const isAlreadySelected = selected.some(
                                (i) => i.id === item.id,
                              );

                              if (checked && !isAlreadySelected) {
                                return {
                                  ...prev,
                                  items: {
                                    ...prev.items,
                                    selected: [...selected, item],
                                  },
                                };
                              }

                              if (!checked && isAlreadySelected) {
                                return {
                                  ...prev,
                                  items: {
                                    ...prev.items,
                                    selected: selected.filter(
                                      (i) => i.id !== item.id,
                                    ),
                                  },
                                };
                              }

                              return prev;
                            });
                          }}
                        />
                        <s-thumbnail
                          alt={`Thumbnail for ${item.title}`}
                          src={item.url ?? "/image-placeholder.jpeg"}
                        ></s-thumbnail>
                        <Typography
                          text={item.title}
                          type="heading"
                          size="xs"
                          tone="subdued"
                          style={{ fontSize: "0.8rem" }}
                        />
                        {item.status && (
                          <s-badge
                            tone={
                              item.disabled
                                ? undefined
                                : ((getToneForLabel(
                                    item.status as string,
                                  ) as Tone) ?? "info")
                            }
                          >
                            {capitalize(item.status as string)}
                          </s-badge>
                        )}
                      </s-stack>
                    </s-grid>
                  </s-clickable>
                  {item.disabled &&
                    (state.items.filtered[index + 1] &&
                    state.items.filtered[index + 1].disabled) && <s-divider />}
                </>
              ))}
            </s-stack>
          )}
        </s-stack>

        <s-button slot="secondary-actions" onClick={closeModal}>
          Close
        </s-button>
        <s-button
          slot="primary-action"
          variant="primary"
          onClick={() => {
            props.action.onSave(state.items.selected as T[]);
            closeModal();
          }}
        >
          Save
        </s-button>
      </s-modal>
    </s-stack>
  );
}

export default ConnectedItems;
