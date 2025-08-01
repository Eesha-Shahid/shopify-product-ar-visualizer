import { redirect } from "@remix-run/node";
import type { ICollectionVisualiser } from "app/models";
import { prepareSuccessResponse } from "app/utils";
import db from 'app/utils/db.server'

async function createCollectionVisualier(
  collectionVisualiser: Omit<ICollectionVisualiser, 'id' | 'productVisualisers'>,
  connectedVisualisers: number[]
) {
  try {
    if (collectionVisualiser.name === '') {
      return Response.json(
        { error: "Visualiser name cannot be empty!" },
        { status: 400 }
      );
    }

    const visualiser = await db.collectionVisualiser.create({
      data: {
        name: collectionVisualiser.name,
        status: collectionVisualiser.status,
        productVisualisers: {
          create: connectedVisualisers.map((value) => ({
            productVisualiser: {
              connect: {
                id: value,
              },
            },
          }))
        }
      }
    });
    return prepareSuccessResponse(visualiser, "Collection Visualiser created Successfully")

  } catch (error) {
    console.error("Error in createProductVisualiser:", error);
    if (error instanceof Response) {
      const errorText = await error.text();
      return Response.json(
        { error: `Response Error: ${error.status} ${error.statusText} - ${errorText}` },
        { status: error.status || 500 }
      );
    }

    return Response.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

async function getCollectionVisualiser(visualiserID: number | null) {
  if (!visualiserID) {
    return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
  }

  return await db.collectionVisualiser.findFirst({
    where: { id: visualiserID },
    include: {
      productVisualisers: true
    },
  });
}

async function getAllCollectionVisualisers() {
  return await db.collectionVisualiser.findMany({
    include: {
      productVisualisers: true
    },
    orderBy: {
      createdAt: "desc",
    }
  });
}

async function deleteCollectionVisualiser(visualiserID: number | null) {
  if (!visualiserID) {
    return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
  }

  try {
    await db.collectionVisualisersOnProductVisualisers.deleteMany({
      where: { collectionVisualiserId: visualiserID },
    });
    await db.pageSettings.deleteMany({
      where: { collectionVisualiserId: visualiserID }
    })
    await db.collectionVisualiser.delete({
      where: { id: visualiserID }
    });
    return redirect("/app/collection-visualisers");
  } catch (error) {
    return Response.json({ error: "Failed to delete visualiser" }, { status: 500 });
  }
}

async function updateCollectionVisualiser(
  collectionVisualiser: Omit<ICollectionVisualiser, 'productVisualisers'>,
  previousIds: number[],
  updateIds: number[]
) {
  
  const toCreate = updateIds
    .filter(updateId => !updateId || !previousIds.includes(updateId))
    .map((value) => ({
      productVisualiserId: value,
    }));

  // const toUpdate = updateIds
  //   .filter(updateId => updateId && previousIds.includes(updateId))
  //   .map((value) => ({
  //     productVisualiserId: value,
  //   }));
  
  const toDelete = previousIds
    .filter(previousId => !previousId || !updateIds.includes(previousId))
    .map((value) => ({
      productVisualiserId: value,
    }))

  await db.collectionVisualiser.update({
    where: { id: collectionVisualiser.id },
    data: {
      name: collectionVisualiser.name,
      status: collectionVisualiser.status,
      productVisualisers: {
        createMany: {
          data: toCreate
        },
        // updateMany: toUpdate.map((item) => ({
        //   where: { productVisualiserId: item.productVisualiserId },
        //   data: { productVisualiserId: item.productVisualiserId }
        // })),
        deleteMany: toDelete
      }
    }
  });  
  
  return redirect('/app/collection-visualisers')

}

export {
  getCollectionVisualiser,
  getAllCollectionVisualisers,
  createCollectionVisualier,
  deleteCollectionVisualiser,
  updateCollectionVisualiser
}